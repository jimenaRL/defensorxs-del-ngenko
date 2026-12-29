import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const source = await readFile(new URL("../src/components/CloudinaryVideo.tsx", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});
const exports = {};
runInNewContext(outputText, { exports, require: createRequire(import.meta.url) });
const CloudinaryVideo = exports.default;

test("plays silently on a loop without controls", () => {
  const html = renderToStaticMarkup(React.createElement(CloudinaryVideo, {
    label: "Video",
    src: "/video.mp4",
    locale: "es",
    fallbackText: "Video unavailable",
  }));
  const video = html.match(/<video\b[^>]*>/)?.[0];
  assert.ok(video);
  for (const attribute of ["autoPlay", "loop", "muted", "playsInline"]) {
    assert.match(video, new RegExp(`\\b${attribute}=""`));
  }
  assert.doesNotMatch(video, /\bcontrols(?:=|\s|>)/);
});

test("renders a default caption track for each locale", () => {
  for (const locale of ["es", "en", "fr"]) {
    const html = renderToStaticMarkup(React.createElement(CloudinaryVideo, {
      label: "Video",
      src: "https://example.com/video.mp4",
      captions: `https://example.com/${locale}.vtt`,
      locale,
      fallbackText: "Video unavailable",
    }));
    assert.match(html, /crossorigin="anonymous"/);
    assert.match(html, new RegExp(`<track[^>]*default=""[^>]*src="https://example.com/${locale}\\.vtt"[^>]*srcLang="${locale}"`));
  }
});

test("omits the caption track when no VTT URL is provided", () => {
  const html = renderToStaticMarkup(React.createElement(CloudinaryVideo, {
    label: "Video",
    src: "/video.mp4",
    captions: null,
    locale: "es",
    fallbackText: "Video unavailable",
  }));
  assert.doesNotMatch(html, /<track\b|crossorigin=/);
});
