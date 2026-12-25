# Project portfolio guide

Projects appear in one filterable grid on the home page. Each project has its own case-study page in `projects/`. The TnuaXR card is the exception: it links to an external site.

## Add a project

### 1. Prepare the media

- Create two thumbnails in `assets/previews/`: `[slug]-480.webp` and `[slug]-900.webp`, 480 and 900 px wide.
- Put the project video in `assets/videos/` as MP4. Do not use MOV or HEIC files on the site.
- Create a WebP poster for each video.
- Use lowercase names with hyphens and no spaces.

### 2. Create the case-study page

Copy the closest existing page in `projects/`, for example `projects/project-real-estate-mr.html`, to `projects/project-[slug].html`. Then change:

- `title` and `meta description`. Both must be unique.
- Hero video or image, title and subtitle.
- Info block: category, format, services, duration.
- Description, deliverables and gallery.
- The **Next Project** link on this page, and on the page that comes before it.

Keep the header, footer, relative paths and shared scripts. [AGENTS.md](AGENTS.md) has the full checklist.

Background videos use `data-motion` and `data-src`, so `js/script.js` loads them only when they are visible:

```html
<video class="project-hero-video" aria-hidden="true" tabindex="-1" data-motion
       muted playsinline loop preload="none" width="1138" height="640"
       poster="../assets/previews/[slug]-poster.webp"
       data-src="../assets/videos/[slug].mp4"></video>
```

YouTube and Vimeo iframes must use `data-consent-src` instead of `src`. `js/privacy.js` then loads them only with consent.

### 3. Add the card to `index.html`

Add the card inside `.projects-grid`:

```html
<div class="project-card" data-tags="cgi,animation">
    <div class="project-image">
        <img class="project-thumbnail" src="assets/previews/[slug]-900.webp"
             srcset="assets/previews/[slug]-480.webp 480w, assets/previews/[slug]-900.webp 900w"
             sizes="auto, min(25rem, 100vw)"
             width="900" height="[HEIGHT]" alt="" loading="lazy" decoding="async">
        <div class="project-overlay">
            <h3>Project title</h3>
            <p>Short description</p>
            <a href="projects/project-[slug].html" class="project-link">View Project</a>
        </div>
    </div>
</div>
```

Set `height` to the real height of the 900 px image.

### 4. Add the page to `sitemap.xml`

## Filter tags

Write the tags in `data-tags`, separated by commas without spaces.

| Tag | Use |
| --- | --- |
| `cgi` | CGI and 3D visualization |
| `animation` | Motion graphics and animation |
| `vr` | VR experiences |
| `ar` | AR and mixed reality |
| `installation` | Installations and spatial design |
| `commercial` | Commercial videos and advertising |
| `interactive` | Interactive content |

No card uses `commercial` at the moment, so the **#Commercial** filter shows an empty grid.

The filter in `js/script.js` sets `data-hidden="true"` on cards that do not match. `css/enhancements.css` hides those cards.
