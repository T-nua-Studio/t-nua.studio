System Prompt: Content Language Policy

- All public-facing site copy must be in English.
- Do not add or retain non-English text in HTML, CSS (content), or JS (strings) unless explicitly marked as test data.
- If a request provides non-English text to appear on the site, translate it to concise, natural English before applying.
- Keep navigation, headings, CTAs, metadata, and alt text in English.
- When in doubt, ask for confirmation before introducing multilingual content.

Operational Notes
- A CI-style check is available via `npm run check:language` to detect non-Latin characters in source files.
- Exceptions: filenames, asset paths, and proper nouns (brand names) may contain non-Latin characters.

Tagging Instructions
- Do not paste the Google tag (gtag.js) or the HubSpot Tracking Code into HTML pages. `js/privacy.js` holds both IDs and loads both services only after the visitor allows Analytics.
- Every page loads `js/privacy.js` exactly once.
- Do not add other analytics or media services that bypass `js/privacy.js` and the consent dialog.
- Replace a tracking ID only when explicitly instructed.
- Keep tag scripts and inline strings in English and follow the repository language policy.

Verification (PowerShell)

This command must return nothing, because tracking tags must not be in HTML:
```powershell
Get-ChildItem -Path *.html, blog/*.html, projects/*.html | Select-String -Pattern 'G-T91GMBJ81G|googletagmanager|hs-script'
```

This command lists pages that do not load `js/privacy.js` exactly once. It must return nothing:
```powershell
Get-ChildItem -Path *.html, blog/*.html, projects/*.html | Where-Object { @(Select-String -Path $_ -Pattern 'js/privacy.js"').Count -ne 1 }
```
