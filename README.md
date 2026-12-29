# Ngenko

Start the development server with `npm install` and `npm run dev`. Run
`npm run lint`, `npm run build`, and `node --test tests/*.test.mjs` to verify
changes.

Each page has a language-prefixed URL, such as `/es/videos`, `/en/escuela`,
or `/fr/ediciones/edicion-1`. Unprefixed routes redirect to the saved language
selection or the browser's preferred supported language, with Spanish as the
fallback. The navigation language selector preserves the current path, query,
and fragment, and remembers the selection for one year.

Edit page copy, navigation labels, metadata, and error messages in
`src/messages/es.json`, `src/messages/en.json`, and `src/messages/fr.json`.
Shared navigation and edition slugs live in `src/data/`; reusable components
are in `src/components/`.

The home page's section text, media placeholder labels, accordion topics, and
gallery captions are in the `home` object of each language file. The
introduction video uses `home.introduction.videoUrl`; `videoPoster` and
`videoCaptions` can contain poster and locale-specific WebVTT URLs or `null`.
When captions are enabled, the video and caption servers must allow
cross-origin requests from the website. Other media placeholders do not load
videos or images.

Store website videos in `public/media/videos/`; they are served from
`/media/videos/` (for example, `public/media/videos/example.mp4` is available
at `/media/videos/example.mp4`). Video files in this folder are ignored by Git
and must be provided separately when deploying.

Styling uses Tailwind CSS. The permitted grayscale palette is defined in
`src/app/globals.css`; use its `white-to-grey-*` utilities and black for text.
