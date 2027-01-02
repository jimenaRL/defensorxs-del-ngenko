import assert from "node:assert/strict";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { after, before, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

let server;
let origin;
let output = "";
let videoFixtureDirectory;
const videoFixture = Buffer.from("video fixture for range requests");

before(async () => {
  videoFixtureDirectory = await mkdtemp(fileURLToPath(new URL("../public/media/videos/route-test-", import.meta.url)));
  await writeFile(join(videoFixtureDirectory, "fixture.mp4"), videoFixture);
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const { port } = listener.address();
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));

  origin = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", (chunk) => { output += chunk; });
  server.stderr.on("data", (chunk) => { output += chunk; });

  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Next.js exited before starting:\n${output}`);
    try {
      await fetch(origin);
      return;
    } catch (error) {
      if (error.cause?.code !== "ECONNREFUSED") throw error;
      await delay(100);
    }
  }
  throw new Error(`Next.js did not start:\n${output}`);
});

after(async () => {
  server?.kill();
  if (videoFixtureDirectory) await rm(videoFixtureDirectory, { recursive: true, force: true });
});

test("each localized route renders on direct requests", async () => {
  const paths = [
    ["", (copy) => copy.home],
    ["/ediciones", (copy) => ({ title: copy.navigation.editions })],
    ["/surterritoria", (copy) => copy.collective],
    ["/ayuda", (copy) => copy.help],
    ["/ediciones/edicion-1", (copy) => copy.editions["edicion-1"]],
    ["/ediciones/edicion-2", (copy) => copy.editions["edicion-2"]],
  ];
  const escapeHtml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
  for (const locale of ["es", "en", "fr"]) {
    const messages = JSON.parse(await readFile(new URL(`../src/messages/${locale}.json`, import.meta.url), "utf8"));
    for (const [path, getCopy] of paths) {
      const response = await fetch(`${origin}/${locale}${path}`, { redirect: "manual" });
      assert.equal(response.status, 200, `/${locale}${path}`);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      const copy = getCopy(messages);
      assert.ok(html.includes(`>${escapeHtml(copy.title)}</h1>`), `heading for /${locale}${path}`);
      if (copy.description) assert.ok(html.includes(escapeHtml(copy.description)), `description for /${locale}${path}`);
      assert.ok(html.includes(`<title>${escapeHtml(copy.title)} | ${escapeHtml(messages.metadata.title)}</title>`), `metadata for /${locale}${path}`);
    }
  }
});

test("media placeholders show decorative icons while retaining accessible labels", async () => {
  const response = await fetch(`${origin}/es`);
  assert.equal(response.status, 200);
  const html = await response.text();
  const image = html.match(/<div role="img" aria-label="Imagen pendiente: Aprender juntxs en la escuela"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  const video = html.match(/<div role="img" aria-label="Video pendiente: Video A"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(image);
  assert.match(image, /<svg aria-hidden="true"[^>]*>/);
  assert.match(image, />Aprender juntxs en la escuela<\/span>/);
  assert.doesNotMatch(image, />Imagen pendiente<\/span>/);
  assert.ok(video);
  assert.match(video, /<svg aria-hidden="true"[^>]*>/);
  assert.doesNotMatch(video, />Video pendiente<\/span>/);
  assert.doesNotMatch(video, /<span\b/);
});

test("image and video placeholders use the site background", async () => {
  for (const path of ["/es", "/es/surterritoria"]) {
    const response = await fetch(`${origin}${path}`);
    const html = await response.text();
    assert.match(html, /<body\b[^>]*class="[^"]*\bbg-background\b/);
    const placeholders = [...html.matchAll(/<div role="img"[^>]*class="([^"]*)"[^>]*>/g)];
    assert.ok(placeholders.length > 0, path);
    for (const [, classes] of placeholders) {
      assert.match(classes, /\bbg-background\b/, path);
    }
  }
});

test("home renders the requested sections and media placeholders in each language", async () => {
  const campaign = "https://www.gofundme.com/f/spirit-of-water-school-mapuche-youth-defend-their-rivers";
  for (const locale of ["es", "en", "fr"]) {
    const response = await fetch(`${origin}/${locale}`);
    const html = await response.text();
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, locale);
    const sections = [...main.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)].map((match) => match[1]);
    assert.equal(sections.length, 8, locale);
    assert.match(sections[0], /<h1\b/);
    assert.match(sections[0], /<h2\b[^>]*>Curacautín<\/h2>/);
    assert.equal((sections[0].match(/<p\b/g) ?? []).length, 4);
    assert.equal((sections[0].match(/role="img"/g) ?? []).length, 0);
    assert.match(sections[0], /<video\b[^>]*\bautoPlay=""[^>]*\bloop=""[^>]*\bmuted=""[^>]*\bplaysInline=""/);
    assert.match(sections[1], /id="purpose-title"/);
    assert.equal((sections[1].match(/<p\b/g) ?? []).length, 2);
    assert.match(sections[2], /id="home-videos-title"/);
    const videoHeadings = { es: "Videos de la Escuela", en: "School Videos", fr: "Vidéos de l&#x27;école" };
    assert.ok(sections[2].includes(`>${videoHeadings[locale]}</h2>`), `video heading for ${locale}`);
    const videos = [...sections[2].matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
    assert.equal(videos.length, 6);
    const titles = videos.map(([, video]) => video.match(/<h3\b[^>]*>(.*?)<\/h3>/)?.[1]);
    assert.deepEqual(titles, [..."ABCDEF"].map((letter) => `${locale === "fr" ? "Vidéo" : "Video"} ${letter}`));
    const descriptionLengths = new Set();
    for (const [, video] of videos) {
      assert.equal((video.match(/role="img"/g) ?? []).length, 1);
      assert.equal((video.match(/<span class="block"/g) ?? []).length, 3);
      const description = video.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]*>/g, "").trim();
      assert.match(description, /^Lorem ipsum/);
      descriptionLengths.add(description.length);
    }
    assert.equal(descriptionLengths.size, 1, `equal-length video descriptions for ${locale}`);
    assert.match(sections[3], /id="context-title"/);
    assert.equal((sections[3].match(/role="img"/g) ?? []).length, 3);
    assert.match(sections[4], /id="importance-title"/);
    assert.match(sections[5], /id="presentation-title"/);
    assert.equal((sections[5].match(/role="img"/g) ?? []).length, 1);
    assert.equal((sections[5].match(/aria-expanded="false"/g) ?? []).length, 3);
    assert.equal((sections[5].match(/<p\b/g) ?? []).length, 7);
    assert.equal((sections[6].match(/role="img"/g) ?? []).length, 1);
    assert.ok(sections[6].includes(`href="${campaign}"`));
    const territory = sections[7].split("<dialog")[0];
    assert.match(territory, /id="territory-title"/);
    assert.equal((territory.match(/role="img"/g) ?? []).length, 6);
    assert.equal((territory.match(/aria-pressed=/g) ?? []).length, 6);
    const labels = [...territory.matchAll(/role="img" aria-label="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(labels).size, 6);
  }
});

test("unprefixed routes select the saved or browser language", async () => {
  for (const [headers, expected] of [
    [{ "accept-language": "fr-CA,fr;q=0.9,en;q=0.8" }, "/fr/ediciones/edicion-1?test=1"],
    [{ "accept-language": "de" }, "/es/ediciones/edicion-1?test=1"],
    [{ "accept-language": "fr", cookie: "ngenko-locale=en" }, "/en/ediciones/edicion-1?test=1"],
  ]) {
    const response = await fetch(`${origin}/ediciones/edicion-1?test=1`, { headers, redirect: "manual" });
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location"), origin);
    assert.equal(location.pathname + location.search, expected);
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
});

test("video assets are served without locale redirects and support range requests", async () => {
  const path = `/media/videos/${basename(videoFixtureDirectory)}/fixture.mp4`;
  const response = await fetch(`${origin}${path}`, { redirect: "manual" });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^video\/mp4/);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), videoFixture);

  const partial = await fetch(`${origin}${path}`, {
    headers: { range: "bytes=0-4" },
    redirect: "manual",
  });
  assert.equal(partial.status, 206);
  assert.equal(partial.headers.get("content-range"), `bytes 0-4/${videoFixture.length}`);
  assert.deepEqual(Buffer.from(await partial.arrayBuffer()), videoFixture.subarray(0, 5));

  const page = await fetch(`${origin}/ediciones`, { redirect: "manual" });
  assert.equal(page.status, 307);
});

test("font assets are served without locale redirects", async () => {
  for (const fontPath of [
    "/fonts/euclid-flex/EuclidFlexMedium.ttf",
    "/fonts/editorial-new-font-family/PPEditorialNew-Regular-BF644b214ff145f.otf",
    "/fonts/roboto/Roboto-Variable.ttf",
    "/fonts/lexend/Lexend-Variable.ttf",
  ]) {
    const response = await fetch(`${origin}${fontPath}`, {
      headers: { "accept-language": "fr" },
      redirect: "manual",
    });
    assert.equal(response.status, 200, fontPath);
    assert.match(response.headers.get("content-type"), /font/, fontPath);
    assert.deepEqual(
      Buffer.from(await response.arrayBuffer()),
      await readFile(new URL(`../public${fontPath}`, import.meta.url)),
    );
  }
});

test("removed videos and escuela routes return 404", async () => {
  for (const locale of ["es", "en", "fr"]) {
    for (const path of ["/videos", "/escuela"]) {
      const response = await fetch(`${origin}/${locale}${path}`, { redirect: "manual" });
      assert.equal(response.status, 404, `/${locale}${path}`);
    }
  }
});

test("the header keeps the site title as the home link, not a navigation item", async () => {
  for (const locale of ["es", "en", "fr"]) {
    const response = await fetch(`${origin}/${locale}`);
    const html = await response.text();
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const nav = header?.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(header);
    assert.ok(nav);
    assert.ok(header.includes(`href="/${locale}"`));
    assert.match(nav, /<button\b[^>]*aria-expanded="false"[^>]*aria-controls="header-navigation"/);
    const links = [...nav.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(links, ["/ediciones", "/surterritoria", "/ayuda"].map((path) => `/${locale}${path}`));
  }
});

test("the language switcher shows each language and marks the active one", async () => {
  for (const locale of ["es", "en", "fr"]) {
    const response = await fetch(`${origin}/${locale}`);
    const html = await response.text();
    const group = html.match(/<div\b[^>]*role="group"[^>]*>([\s\S]*?)<\/div>/)?.[1];
    assert.ok(group, locale);
    const buttons = [...group.matchAll(/<button\b([^>]*)>([^<]+)<\/button>/g)];
    assert.equal(buttons.length, 3, locale);
    for (const [index, language] of ["es", "en", "fr"].entries()) {
      assert.match(buttons[index][1], new RegExp(`\\blang="${language}"`));
      assert.match(buttons[index][1], new RegExp(`\\baria-pressed="${language === locale}"`));
      assert.equal(buttons[index][2], language.toUpperCase());
    }
  }
});

test("the header identifies the current page or section", async () => {
  for (const [path, href, current] of [
    ["/es", "/es", "page"],
    ["/es/ediciones/edicion-1", "/es/ediciones", "location"],
  ]) {
    const response = await fetch(`${origin}${path}`);
    const html = await response.text();
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    assert.ok(header);
    const active = [...header.matchAll(/<a\b([^>]*)>/g)]
      .filter((match) => /\baria-current=/.test(match[1]));
    assert.equal(active.length, 1, path);
    assert.ok(active[0][1].includes(`href="${href}"`), path);
    assert.ok(active[0][1].includes(`aria-current="${current}"`), path);
    const classes = active[0][1].match(/\bclass="([^"]*)"/)?.[1].split(/\s+/);
    assert.ok(classes, path);
    assert.ok(!classes.includes("underline"), path);
    assert.ok(classes.includes("hover:no-underline"), path);
  }
});

test("unknown editions and paths return a localized real 404", async () => {
  for (const path of ["/fr/ediciones/edicion-3", "/fr/ediciones/toString", "/fr/no-existe"]) {
    const response = await fetch(`${origin}${path}`, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /Page introuvable/, path);
  }
});

test("editions render translated content and metadata", async () => {
  for (const [locale, title] of [["es", "Edición 2"], ["en", "Edition 2"], ["fr", "Édition 2"]]) {
    const response = await fetch(`${origin}/${locale}/ediciones/edicion-2`);
    const html = await response.text();
    assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`));
    assert.match(html, new RegExp(`<title>${title} \\|`));
  }
});
