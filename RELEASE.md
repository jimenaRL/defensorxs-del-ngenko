# Release notes: project structure

This snapshot describes the website at commit `3695bd3`. The package version
is `0.1.0`; no release tag is specified.

## What's included

- Responsive website for Escuela Defensorxs del Ngenko, with Spanish, English,
  and French content and a language selector.
- Localized home, editions, Sur Territoria, and help pages. The editions
  section includes two individual edition pages.
- Eight home-page sections, including video placeholders, a pedagogy
  accordion, a fundraising link, and a territory gallery with a full-size view.
- Image and video placeholders with centered icons and accessible labels.
- Localized page metadata, not-found pages, and error messages.

## Current limitations

- Much of the page copy is placeholder text, and media placeholders do not
  display actual images or videos.
- The edition and help pages contain introductory content rather than
  complete presentations.
- Video files under `public/media/videos/` are ignored by Git and must be
  supplied separately for deployment.

## Running and checking

```sh
npm install
npm run dev
```

For production, run `npm run build` followed by `npm run start`. The repository
also provides `npm run lint` and `node --test tests/*.test.mjs` for validation.
See [README.md](README.md) for content editing and routing details.
