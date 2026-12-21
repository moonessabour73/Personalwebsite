# Moones Sabour | Personal portfolio

Edit frontend/index.html and frontend/art.jpg, then run npm run build with Node 20+. Commit both generated outputs.

## GitHub Pages
Select main and /docs in Settings → Pages. Set the custom domain to moonessabour.ir. The static export uses the bundled content. The editor and uploads require the Worker.

## Full website
The backend template is worker/template.js. Build before deployment. With Cloudflare R2 enabled, run npx wrangler login, npx wrangler r2 bucket create moones-portfolio-media, then npx wrangler deploy and npx wrangler secret put EDITOR_KEY. Enter a high-entropy private key at the prompt. Visit /#admin to manage the portfolio. The Worker serves the entire site, including /api/content and /media/. Connect the domain to the Worker instead of Pages for this deployment.

The existing hosted bucket contents and credentials are excluded. Copy portfolio.json and media/ to the new bucket separately if migrating saved edits.
