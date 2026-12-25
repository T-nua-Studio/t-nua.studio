# T-NUA Studio website

Portfolio website of T-NUA Studio: CGI, 3D animation, interactive and immersive experiences.
Live site: <https://t-nua.com>

The site is static, multi-page HTML with vanilla CSS and JavaScript. There is no bundler, framework or shared layout: each page contains its own header and footer.

## Structure

```text
index.html               Home: hero, services, projects, blog preview, clients, contact
blog/                    Blog index and articles
projects/                One case-study page per project
privacy.html             Privacy policy
cookies.html             Cookie policy
accessibility.html       Accessibility statement
css/style.css            Font declarations and base styles
css/enhancements.css     Color variables, hero, cards, filters, blog and case-study styles
css/compliance.css       Consent UI, legal pages, contact dialog, focus styles
js/script.js             Navigation, project filter, background videos, contact dialog
js/privacy.js            Consent, Google Analytics, HubSpot tracking, external media
assets/fonts/            Self-hosted Inter, Sora and Space Grotesk with their OFL licences
assets/previews/         Project thumbnails (480 and 900 px wide) and posters
assets/videos/           Project videos
assets/videos/previews/  Short background videos and their posters
scripts/                 Repository checks
sitemap.xml, robots.txt  Search engine files, edited by hand
CNAME, .nojekyll         GitHub Pages configuration
```

`js/gallery-organizer.js` and `js/generate-gallery.js` belong to the removed gallery section. No page loads them.

## Local development

```powershell
npm install
npm start
```

`npm start` serves the site at <http://localhost:3000>. Use a server instead of opening the HTML files directly, because some features need HTTP.

## Checks

```powershell
npm run build
npm run check:language
```

- `build` only prints a message. The site has no build step.
- `check:language` fails when HTML, CSS or JavaScript contains non-Latin text. All public copy must be in English.

## Third-party services

| Service | Use | When it loads |
| --- | --- | --- |
| HubSpot tracking code | Visit analytics | After the visitor allows Analytics |
| HubSpot Forms | Contact form | When the visitor opens the contact dialog |
| Google Analytics | Visit analytics | After the visitor allows Analytics |
| YouTube, Vimeo | Embedded videos | After the visitor allows External media |

Fonts come from `assets/fonts/`. The site does not use Google Fonts servers.

## Documentation

- [AGENTS.md](AGENTS.md): rules for changing the site
- [design.md](design.md): design system
- [PROJECT_PORTFOLIO_GUIDE.md](PROJECT_PORTFOLIO_GUIDE.md): how to add a project
- [DEPLOYMENT.md](DEPLOYMENT.md): how to publish
- [CONTACT_FORM_SETUP.md](CONTACT_FORM_SETUP.md): how the contact form works
- [PRIVACY_COMPLIANCE.md](PRIVACY_COMPLIANCE.md): privacy operations
- [SEO_GROWTH_PLAN.md](SEO_GROWTH_PLAN.md): SEO plan
- [CLOUDFLARE_MIGRATION_PLAN.md](CLOUDFLARE_MIGRATION_PLAN.md): postponed hosting migration

## License

© T-NUA Studio. All rights reserved. The fonts in `assets/fonts/` use the SIL Open Font License 1.1.
