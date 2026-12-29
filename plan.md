## Implementation plan

No files should be changed for this plan.

### 1. Prepare the Cloudinary assets
- Upload the first homepage video to the Cloudinary Media Library.
- Choose a public, descriptive asset name such as `ngenko/home/introduction`.
- Export the original as an MP4 with H.264/AAC encoding for broad browser support.
- Create a 16:9 poster image, for example 1280×720.
- If the video needs text support, provide WebVTT caption files for Spanish, English, and French.

Avoid frontend API keys or upload secrets. The Cloudinary cloud name and public asset IDs are public and can safely be stored in the locale JSON files.

### 2. Define the media URLs
Add URL fields beside the existing introduction metadata in [src/messages/es.json](/home/warmi/dev/ngenko/src/messages/es.json), [src/messages/en.json](/home/warmi/dev/ngenko/src/messages/en.json), and [src/messages/fr.json](/home/warmi/dev/ngenko/src/messages/fr.json).

Possible structure:

- `introduction.videoUrl`
- `introduction.videoPoster`
- `introduction.videoCaptions`

Example delivery URL:

```text
https://res.cloudinary.com/<cloud-name>/video/upload/f_auto,q_auto:eco,c_limit,w_1280/<public-video-id>.mp4
```

The poster can use Cloudinary’s image delivery transformations:

```text
https://res.cloudinary.com/<cloud-name>/image/upload/f_auto,q_auto:eco,c_limit,w_1280/<public-poster-id>.jpg
```

Keep the existing `introduction.video` label, as it is the accessible name/caption for the video.

### 3. Add a dedicated Cloudinary video component
Create a reusable server-compatible component, for example [src/components/CloudinaryVideo.tsx](/home/warmi/dev/ngenko/src/components/), that renders:

- Native HTML `<video>` controls
- `playsInline`
- `preload="metadata"`
- The Cloudinary poster
- A `16:9` responsive frame
- A `<track>` element when a captions URL is available
- Text explaining that the browser cannot play the video as fallback content
- A visible or accessible label matching `introduction.video`

Do not add the Cloudinary React/JavaScript SDK or a separate package unless richer player features are explicitly required. A native `<video>` is sufficient for controls, keyboard use, mobile playback, and a Cloudinary-hosted MP4.

### 4. Replace only the first homepage placeholder
In [src/app/[lang]/page.tsx](/home/warmi/dev/ngenko/src/app/[lang]/page.tsx:19), replace the first `MediaPlaceholder` call with `CloudinaryVideo`.

Pass the localized label and media URLs:

```tsx
<CloudinaryVideo
  label={home.introduction.video}
  src={home.introduction.videoUrl}
  poster={home.introduction.videoPoster}
/>
```

Leave the remaining video placeholders unchanged so this plan only replaces the first section’s media.

### 5. Preserve responsive layout and styling
- Use the existing grayscale and Tailwind conventions.
- Keep the player at `aspect-video` or `16 / 9`.
- Constrain its width consistently with the first section grid.
- Add component-specific CSS only if Tailwind classes are insufficient.

No Next.js remote image configuration would be needed for a native `<video>` and poster URL.

### 6. Add locale-aware captions
- Spanish should use `srclang="es"`.
- English should use `srclang="en"`.
- French should use `srclang="fr"`.
- Mark the active locale’s captions as `default`.
- Store only VTT URLs, not translated captions, in the locale JSON.

### 7. Validate the implementation
Run:

```bash
npm run lint
npm run build
node --test tests/*.test.mjs
```

Manually verify:

- The poster and video load from Cloudinary.
- Playback controls work with mouse and keyboard.
- Mobile playback is inline.
- The 375px layout remains intact.
- Captions appear and match the selected language.
- There are no browser console errors.
- The remaining placeholder videos retain their current behavior.
- Loading metadata does not begin a full download unnecessarily.

Implementation is currently blocked only on the Cloudinary cloud name and public asset IDs.
