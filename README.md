# DN Wedding — Wedding Invitation Website

**Live site:** https://nutdollar.netlify.app

A responsive one-page wedding invitation for a real couple, built with plain HTML, CSS and vanilla JavaScript. No framework, no build step, no backend. It is deployed on Netlify from this GitHub repository and is shared with guests as a link, including a share preview for LINE and Facebook.

## What this project shows

The site was taken from a visual mockup to a deployed product: layout, interaction, content, share preview and hosting. These are the points a reviewer can verify directly in the code.

**Front-end engineering**
- Responsive layout with CSS Grid and Flexbox, from small phones to desktop. The navigation becomes a hamburger menu on small screens (`css/responsive.css`).
- Design tokens as CSS custom properties (colours, fonts, spacing). The CSS is split by purpose: `style.css` (base and components), `animations.css` (motion), `responsive.css` (breakpoints), `gallery.css` (photo grids and viewer).
- Decorative flowers are hand-built SVG symbols defined once in `index.html` and reused in every corner, so decoration adds no extra image requests.
- Thai typography in Sarabun, with Cormorant Garamond for the Latin labels and Pinyon Script for the ampersand and Thank You.

**JavaScript, no libraries** (`js/`)
- **Countdown** to the first ceremony. The target time carries an explicit UTC+07:00 offset, so the countdown is correct for guests in any time zone (`countdown.js`).
- **Two photo-book galleries** (`gallery.js`): a justified grid where every row fills the width and each photo keeps its shape. The photos are shared out evenly over the rows, so none is left alone at the end, and the layout is recalculated with `ResizeObserver`. Long galleries fold on phones behind a “show all” button.
- **Full-screen viewer** shared by both galleries (`viewer.js`): thumbnail strip, grid of all photos, slideshow, zoom, Fullscreen API where the browser supports it, keyboard control, and swipe, pinch-to-zoom, double tap and drag on touch screens, built on Pointer Events. Keyboard focus stays inside while it is open and returns to the photo on close.
- **Add to Google Calendar** link generated from the wedding date and address in the config (`main.js`).
- **Copy address** button using the Clipboard API, with a fallback that selects the text when the API is unavailable.
- **Scroll-reveal** animations with `IntersectionObserver`, an opening "seal" cover, and an optional background-music button that only starts after the guest taps, because browsers block autoplay.
- Galleries, map, song, date and links are all driven by one config file (`config.js`), so content changes do not require touching the logic. Each photo carries its pixel size, so the grid lays out before the photos load.

**Accessibility and robustness**
- Semantic landmarks and headings, Thai `aria-label`s on controls, descriptive `alt` text on photos, visible keyboard focus.
- `prefers-reduced-motion` switches every animation off.
- Without JavaScript the cover never appears and all content stays visible.
- Deep links such as `/#location` skip the opening cover.

**Performance and delivery**
- All photos are WebP, below-the-fold images use lazy loading, and the hero image is preloaded. The grids load small thumbnails; the large photo only loads when a guest opens it, and the viewer preloads the next and previous photos.
- Open Graph and Twitter meta tags with a 1200×630 preview image.
- Git history with one commit per feature, and Netlify deployment from GitHub.

## Tech stack

HTML5 · CSS3 (Grid, Flexbox, custom properties, SVG) · JavaScript (ES6+, no dependencies) · WebP images · Google Fonts · Git and GitHub · Netlify

## Project structure

```text
index.html          page structure and text content
css/
  style.css         base styles and components
  animations.css    opening sequence, scroll reveal, countdown tick
  responsive.css    tablet and phone layouts
  gallery.css       photo grids and the full-screen viewer
js/
  config.js         date, links, music, song and both galleries (edit here)
  countdown.js      live countdown
  gallery.js        photo-book grids
  viewer.js         full-screen photo viewer
  main.js           cover, music, mobile menu, calendar link, map, copy address, dress code
assets/
  images/           WebP photos and the share preview
    thumbs/         small grid versions of the Thai outfit photos
    casual/         casual outfit photos, with thumbs/ for the grid
  icons/            favicon
```

## Credits and how this was built

This project was built with AI assistance, and the roles are stated openly:

| Role | Who / what |
|------|------------|
| Project planning, software and system architecture design, and review | **Jenjira Huaisai** |
| Visual design and wedding image generation | ChatGPT (image generation) |
| Code writing (HTML, CSS, JavaScript) | Claude (Anthropic) |

Jenjira defined the requirements and the structure of the site (sections, configuration-driven content, deployment on Netlify from GitHub). She also reviewed the generated code and decided what to change, accept or ship. The Thai outfit photos are AI-generated illustrations based on the couple's photo. The casual outfit photos (white T-shirt and jeans) are real photographs of the couple.

Contact: https://www.jenjirahuaisai.com

---

# Owner guide

Everything below is for maintaining the site.

## Guest experience
1. **Opening cover:** the guest taps the D&N seal, the card lifts away and music starts (if a song is set).
2. **Hero:** names, date, live countdown to the first ceremony (09.09 น.) and an add-to-Google-Calendar link, with the couple photo on the right.
3. **Casual outfit gallery** (“Just Us · เสื้อขาว ยีนส์ฟ้า”): a photo-book grid on a light denim background. Tap a photo to open the full-screen viewer: swipe or use the arrows, pinch or double tap to zoom, play a slideshow, or see all photos as a grid. On phones the grid shows three rows and a “ดูทั้งหมด” button.
4. **Ceremony schedule** with illustrated icons.
5. **Location:** photo, address, Google Maps button, copy-address button and a small map (a real embedded map if `googleMapsEmbedUrl` is set).
6. **Thai outfit gallery** (“Wedding Look · ชุดไทยวันวิวาห์”): the same grid and viewer.
7. **Our song** card, **dress code** (tap the swatches) and a thank-you footer with the hashtag and the apology line from the printed card.

A link straight to a section (e.g. `…/#location`) skips the cover. On phones the menu is behind the hamburger button.

## Editing
- **Text** (names, parents, schedule, address shown on the page): `index.html`
- **Date, links, music, song, gallery:** `js/config.js`
  - `googleMapsUrl`: the couple's pinned share link. Until it's set, the button searches for the village name.
  - `googleMapsEmbedUrl`: optional inline map (the `src` URL from Google Maps → Share → Embed a map).
  - `musicFile`: e.g. `assets/audio/song.mp3`. The music button appears only when this is set.
  - `songTitle`, `songArtist`, `songLink`: the song card. If `songLink` is empty the card opens a Spotify search.
  - `spotifyEmbedUrl`: optional. When set, the song card is replaced by a Spotify player.
  - `casualGallery` and `weddingGallery`: one line per photo, `{ src, thumb, width, height, alt }`. `src` is the large photo for the viewer, `thumb` the small one for the grid, `width`/`height` the photo's size in pixels and `alt` a short description. The order in the list is the order on the page. Delete a line to remove a photo.
- **Photos:** `assets/images/` (WebP). `hero-couple.webp` is the hero, `story-bg.webp` the story background, `location.webp` the location photo, `photo-01…10.webp` the Thai outfit gallery (small versions in `thumbs/`), `casual/casual-01…19.webp` the casual gallery (small versions in `casual/thumbs/`), `og-cover.jpg` the share preview (1200×630). Replace `location.webp` with a photo of the venue when you have one.
- **Unused files:** `hero.webp`, `portrait.webp` and `gallery-1…4.webp` belong to the previous design and are no longer used. They can be deleted.
- **RSVP button:** it scrolls to the thank-you section. To collect replies, change `href="#thanks"` on the two RSVP links in `index.html` to your LINE or form link.

## Before sharing the link
- [ ] The `og:` meta tags in `index.html` point to https://nutdollar.netlify.app.
- [ ] Add the pinned Google Maps link.
- [ ] Add the song file, or leave it empty (no music button).
- [ ] The couple approves every photo.
- [ ] Check the credit link in the footer.
- [ ] Send the link to yourself in LINE and check the preview image. LINE caches previews, so add `?v=2` to the link if an old image shows.

## Deploy (Netlify)
1. Push this folder to a GitHub repository.
2. Netlify → Add new project → Import from GitHub. Leave the build command empty and set the publish directory to `/`.