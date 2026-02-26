# Birthday Magazine Flipbook (React + Vite + Tailwind)

A customizable flipbook-style birthday magazine using `react-pageflip`, React, Vite, Tailwind CSS, and TypeScript.

## 1) How to Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2) How to Replace Photos

Replace image files inside `src/assets/photos/` with your own photos while keeping the same filenames (or update imports in `src/content/magazine.ts`).

Included placeholders:

- `src/assets/photos/cover.jpg`
- `src/assets/photos/photo1.jpg`
- `src/assets/photos/photo2.jpg`
- `src/assets/photos/photo3.jpg`
- `src/assets/photos/photo4.jpg`
- `src/assets/photos/photo5.jpg`

Recommended image size:

- Portraits / article images: around `1200x1600`
- Cover / quote backgrounds: around `1600x2200`
- Photo spread images: around `1200x900` or larger

## 3) How to Edit `magazine.ts`

Edit only `src/content/magazine.ts` to customize:

- Issue label/date (`MAGAZINE_ISSUE`)
- Page order
- Page text content
- Headings, quotes, captions
- Cover nameplate (e.g. recipient name)
- Scrapbook decoration tags/stamps per page
- Photo spread layout style (`collage_a`, `collage_b`, `polaroid_strip`)
- Which page types are used

The site renders pages from the `magazinePages` array and picks components based on each page's `type`.

## 4) How to Change Page Size and Fonts

Page size is controlled in `src/components/Flipbook.tsx`:

- `width`, `height`
- `minWidth`, `maxWidth`
- `minHeight`, `maxHeight`

Fonts are loaded in `index.html` (Google Fonts) and mapped in `tailwind.config.ts`:

- Headline serif: `Playfair Display`
- Body sans: `Inter`

You can swap them by editing:

- `index.html` font `<link>`
- `tailwind.config.ts` `fontFamily`

## 5) How to Add/Remove Pages

Add or remove objects in `src/content/magazine.ts` from the `magazinePages` array.

Supported page types:

- `cover`
- `editors_letter`
- `feature`
- `photo_spread`
- `album_gallery`
- `quote`
- `timeline`
- `closing`

If you add a new page type, create a matching page component in `src/pages/` and update the switch in `src/App.tsx`.

## New Scrapbook Content Fields (Optional)

Examples in `src/content/magazine.ts`:

- `coverNameplate`: small badge shown on the cover (e.g. `"For Maria"`)
- `decorations`: adds scrapbook tags/stamps with position and tone
- `layout` (photo spread only): choose from:
  - `collage_a`
  - `collage_b`
  - `polaroid_strip`

Example:

```ts
{
  type: "photo_spread",
  heading: "Trip Roll",
  layout: "polaroid_strip",
  decorations: [
    { kind: "stamp", text: "film roll", position: "top-right", tone: "olive", rotateDeg: 8 }
  ],
  photos: [...]
}
```

## Optional Libraries To Make It Even Better

This project now includes and uses:

- `motion` (animations for stage, hint, controls, progress)
- `react-aria-components` (accessible settings + page index popovers)
- `rough-notation` (scrapbook-style annotations)
- `react-photo-album` (optional `album_gallery` page type)

Optional next addition:

- `lenis` (or `lenis/react`) for smoother outer-page scrolling

## Reader UX (Built-In)

- Keyboard shortcuts:
  - `←` / `→` : previous / next page
  - `M` : toggle sound
  - `H` : show/hide flip hint
- `Page Index` button for quick jumps
- `Settings` button for sound + hint overlay toggles
- Progress bar + current page label under the flipbook

## Sound File Note

`src/assets/sounds/page-flip.mp3` is included as a placeholder path. Replace it with a short, subtle page-flip MP3 for production use. Sound is off by default and can be enabled with the UI button after the user interacts (browser autoplay-safe behavior).
# BirthdayScrapbook
