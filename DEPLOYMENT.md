# Deployment

## Current setup

| Item | Value |
| --- | --- |
| Hosting | GitHub Pages |
| Repository | `T-nua-Studio/www.t-nua.studio` |
| Published branch | `main`, repository root |
| Domain | `t-nua.com`, set in `CNAME` |
| `www.t-nua.com` | Redirects to `t-nua.com` |
| Jekyll | Disabled by `.nojekyll` |

Every push to `main` publishes the site. GitHub Pages serves the whole repository, so every committed file has a public URL. This includes documents that no page links to.

## Publish a change

1. Check the site locally with `npm start`.
2. Run the checks:

   ```powershell
   npm run check:language
   ```

3. Review the changed files:

   ```powershell
   git status
   ```

4. Stage only the files that belong to the change. Replace the paths with your own:

   ```powershell
   git add index.html css/style.css
   ```

5. Commit and push:

   ```powershell
   git commit -m "Describe the change"
   ```

   ```powershell
   git push origin main
   ```

6. Wait for the Pages build in the **Actions** tab, then check <https://t-nua.com>.

### About `npm run deploy`

`npm run deploy` runs `git add .`, commits with the message "Deploy website" and pushes to `main`. It publishes **every** untracked and changed file, including unfinished pages. Use it only when `git status` shows nothing else. `npm run deploy:safe` shows the status and pauses first.

## When you add or remove a page

- Update `sitemap.xml`.
- Update links that point to the page.
- Follow the page checklist in [AGENTS.md](AGENTS.md).

## Troubleshooting

- **A build was cancelled:** several pushes in a short time cancel each other. Wait for the last build.
- **The old version is still visible:** wait a few minutes and reload without the cache.
- **The domain stopped working:** check that `CNAME` contains `t-nua.com`, then check the custom domain in **Settings → Pages** and the DNS records.

GitHub limits a single file to 100 MB. The largest project video is about 77 MB, see [CLOUDFLARE_MIGRATION_PLAN.md](CLOUDFLARE_MIGRATION_PLAN.md).
