# Stafida Analytica

The seven main pages and eleven category pages use Next.js 16 App Router, React 19 and strict TypeScript. The existing Cloudflare Worker handles D1 storage, the website manager, analytics and contact requests. Node 24 and npm are required. Use a Node version supported by the pinned Cloudflare CLI for Cloudflare commands.

## Development

- Run `npm ci` to install dependencies from the lockfile.
- `npm run dev` runs Next.js at http://localhost:3000 with the default content. Use this for page design and fast refresh.
- `npm run typecheck` checks the TypeScript app. `npm test` builds the site and runs the SQLite-backed integration tests.
- `npm run preview` runs a full local preview at http://127.0.0.1:8787/ with the editor, uploads and enquiry inbox. Open [Website manager](http://127.0.0.1:8787/admin.html). The old inbox URL also works. Find the private local key in `private/preview-key.txt`. Keep the key private. This preview uses `.preview.sqlite` and sends no mail.

## Editor guide

- **Pages** lets you change the titles, search descriptions, headings, body copy and link labels of existing pages. Fields follow the page's reading order. About Us and Services group the fields under their section headings. **View** opens the public page. After saving, refresh the page to check it.
- **Team** controls names, roles, biographies, portraits and membership of the leadership or consultant sections.
- **Pricing** includes ward packages, regional rates, discounts and add-ons. Enter prices with their currency. Put each feature or deliverable on its own line. For regional rates use one line per tier, for example `Bronze | KSh 600,000`. Packages shown on the site also appear on the enquiry form.
- **Publications** supports article text, a PDF or an HTTPS link. Without article text or a file link the page shows an enquiry link for that publication. Entries appear in list order.
- **Site details** changes shared email addresses, numbers, location, social links and footer text.
- **Enquiries** stores messages and lets the team track follow-up. **Overview** shows recent enquiries and page requests over 30 days, including repeat visits.

For a new entry, select **Show on the website** before saving to publish it. Clear that option to save a private draft. Saving a visible entry changes the website immediately. Use the arrows to reorder entries. Delete requires confirmation. Edits by another session are protected from accidental overwrites. If a save conflict occurs, copy the unsaved text before reloading.

Images can be JPEG, PNG or WebP. Uploads have a 1.5 MB limit per file. Use a hosted HTTPS link for a larger report. Unpublished uploads are restricted, but previously downloaded files cannot be recalled. Removing an entry does not purge its stored file. Plan storage cleanup and backups before launch.

## Project structure and release

- The home route, six other main routes and nested Services and About routes live in `src/app`. Shared navigation, footer, page sections and collections live in `src/components`. Preserve the order of fields in `content.json` when changing a page. Existing saved edits refer to field positions.
- `npm run build` creates a static Next.js export in `out/`, legacy redirects and a server bundle in `.worker/`. The Worker serves the export for default content. It uses the same React components to render saved content and report requests. Static hosting alone needs clean URL resolution and does not provide the editor, analytics or direct submissions.
- Keep redirects in `site-routes.mjs` aligned with component section IDs. Both clean routes and the original .html URLs work through the Worker. The sitemap lists all eighteen canonical routes. The Services and About menus use the category list in `site-routes.mjs`. Academic Support reads the academic fields from Our Divisions.
- Only public resources belong in `public/`. Never publish the source directory, local database, preview key, private payment details or document templates.
- For Cloudflare use a Node version supported by the pinned CLI, for example Node 24.22. Run `npm run cf:build`. Output goes into `.cloudflare/output`. Use `npm run cf:dev` for Cloudflare development.
- Configure the intended D1 database as `DB`. Apply `migrations/0001_enquiries.sql` followed by `migrations/0002_content.sql`. Configure a new random `INBOX_TOKEN` secret of at least 32 characters. It grants full administrative access, so never reuse the preview key. Protect the management pages and private API with additional access controls when appropriate. Use HTTPS.
- Confirm client approval of pricing, publications, images, privacy wording, retention, backups, business contacts and the canonical domain. Test the deployed workflow before launch. The key grants shared access. There are no individual staff accounts or automated email notifications.

## Design

Header, typography, colour system and homepage follow the supplied [Stafida reference](https://mainaenock.github.io/stafida-analitica/). The emblem and live lettering are separate so text stays sharp. The Next.js layout imports DM Sans and Instrument Serif through Fontsource. The reference photos, dashboard fonts and Font Awesome assets are served locally from `public/assets/brand`.
