# NexaBridge Digital website

Fictional digital services agency website for a portfolio project. Static HTML, CSS and JavaScript, hosted on GitHub and deployed on Vercel (free Hobby plan, default `.vercel.app` URL).

## Structure

- `index.html`, `about.html`, `services.html`, `service-*.html`, `approach.html`, `projects.html`, `insights.html`, `article.html`, `contact.html`, `consultation.html`, `faq.html`, `privacy.html`, `terms.html`, `404.html`: page shells. Visible content is rendered from `content/site.json`.
- `content/site.json`: every visible word on the site. This is the only file you need to edit for content.
- `script.js`: renders pages from the content file, handles the menu, forms, and scroll effects.
- `styles.css`: design system (palette, typography, layout).
- `admin/`: Decap CMS editor at `/admin`. Not linked anywhere on the site and excluded from search.
- `api/auth.js`, `api/callback.js`: GitHub sign-in functions for the admin, run on Vercel.
- `robots.txt`, `sitemap.xml`, `favicon.svg`.

## Editing content (after setup)

1. Go to `https://YOUR-PROJECT.vercel.app/admin`.
2. Sign in with GitHub. Only the repository owner can publish changes.
3. Edit any field, click Publish. Vercel redeploys automatically within about a minute.

## One-time setup

1. **GitHub repository.** Create a public repository named `nexabridge-website`, upload this folder, and commit to `main`.
2. **Vercel.** Import the repository at vercel.com (Hobby plan). Note the `.vercel.app` URL.
3. **Replace placeholders.** Set `YOUR-PROJECT.vercel.app` in `sitemap.xml`, `robots.txt`, and `admin/config.yml`. Set `YOUR_GITHUB_USERNAME` in `admin/config.yml`. Commit.
4. **GitHub OAuth App.** GitHub → Settings → Developer settings → OAuth Apps → New. Homepage URL: `https://YOUR-PROJECT.vercel.app`. Authorization callback URL: `https://YOUR-PROJECT.vercel.app/api/callback`. Copy the Client ID and generate a Client secret.
5. **Vercel environment variables.** Add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, then redeploy.
6. **Web3Forms.** Create a free account at web3forms.com using nexabridge@gmail.com. Copy the access key, paste it into `contact.web3formsKey` in the admin (or in `content/site.json`), and publish. Until then, forms show a demonstration-mode message and do not claim to send.
7. **Test the admin.** Sign in, change one service summary, publish, confirm the change on the live site, then sign out.

## Before publishing

- Replace the `[INSERT ...]` placeholders in the privacy and terms drafts and have them reviewed.
- Add `images/og-image.png` (1200 x 630) for LinkedIn link previews.
- Confirm the tools in the toolkit list are ones you actually use.
- Keep the fictional disclaimer in the footer.

## Keep in sync

Decap rewrites `content/site.json` using the fields in `admin/config.yml`. If you add a new key to the content file, add it to the config too, or the editor will drop it on the next save.
