

### Using Variables in SCSS

Example of using variables in components:

```scss
.my-element {
  @include transition(all);
}
```

## Importing Publication Content

Publication copy and article details can be maintained in the ArchieML Google Doc with ID
`1HPjO05X6YD3RQee_1tnkHw-XSInXHcbZ3loaGKEoEmM`. The document must be shared so the importer
can view it (for the export workflow, set General access to “Anyone with the link”).
For a private Doc, the importer also supports Google service-account authentication:

1. Enable the Google Drive API in the service account's Google Cloud project.
2. Share the Doc with the service account's `client_email` as a Viewer.
3. Store its downloaded JSON key outside this repository and set
   `GOOGLE_APPLICATION_CREDENTIALS` to that file's path.

```bash
GOOGLE_APPLICATION_CREDENTIALS=/path/outside/repo/service-account.json npm run import:publications
```

The credential file is never written by the importer. Do not commit it.

Run the importer after editing the document:

```bash
npm run import:publications
```

The importer downloads the Google Doc as plain text, parses the ArchieML into a generic object,
maps that object to the site's publication data model, validates it, and writes
`src/data/publications-content.json`. The source-to-site mapping is configured in
`scripts/publications-import-map.json`, separately from the parser. Update that file when the Doc's
nesting or field names change; the importer code should not need changes for those edits. Source
paths use dot notation and can pass through nested objects and arrays.

The site overlays publication names/layout and article fields from the imported JSON onto
`src/data/publications.js`. Existing image metadata stays in the code unless it is explicitly
provided in the Doc. Articles should keep their existing IDs and `publicationId` values. New
articles are supported when they include `id`, `title`, `publicationId`, and at least one image;
new records append to their publication's existing article list.

Article images are stored as an `images` array with each filename's extension included (for example
`poy25.webp` or `animation.gif`). The first image is used for the image card, and all images are
shown in the lightbox. Do not add a separate `specialType` field; formats can vary within an article.
Set `hide: true` to omit an article from the page. Set `lightboxReady: false` to show its card
without making it interactive.
Write-up paragraphs support sanitized inline links and basic emphasis. Links are opened in a new
tab; unsupported HTML and attributes are removed.

To use a different document, set `PUBLICATIONS_DOC_ID` or pass `--doc-id`:

```bash
PUBLICATIONS_DOC_ID=YOUR_DOC_ID npm run import:publications
npm run import:publications -- --doc-id YOUR_DOC_ID
```

An exported text file can be imported without contacting Google:

```bash
npm run import:publications -- --input ./path/to/publications.txt
```

The current mapping expects a `[publications]` array containing publication records, each with a
nested `[.articles]` array. Repeat `id:` to begin each new publication/article record. Use
`[.content]` with `*` lines for separate write-up paragraphs. If the Doc structure changes, adjust
`publicationsPath`, `articlesPath`, or the field-to-source paths in
`scripts/publications-import-map.json`. For example, `branding.displayName` can map a nested
source field to the site's `name` field:

```text
[publications]
id: natgeo
name: National Geographic
layout: image-grid
[.articles]
id: poy25
title: Pictures of the year
publicationId: natgeo
[.content]
*First paragraph of the write-up.
*Second paragraph of the write-up.
[]
[.images]
*poy25.webp
*poy25-detail.gif
[]
date: Nov. 2025
role: dev (react)
hasAward: true
articleUrl: https://www.nationalgeographic.com/photography/graphics/pictures-of-the-year-2025
[]
[]
```

The target article fields are `id`, `title`, `publicationId`, `content`, `images`, `date`, `role`,
`hasAward`, `articleUrl`, `category`, `caption`, `specificPub`, `hide`, `lightboxReady`, and
`detailImgs`.
The mapping file selects which source fields populate them. Run `npm test` to verify the mapping
behavior and run the importer again to refresh generated JSON after each Doc update.

## Deploying to GitHub Pages

The project deploys the `dist/` build to the `gh-pages` branch. On a fresh checkout, install
dependencies first. If you changed publication content in the Google Doc, import it before
deploying:

```bash
npm install
npm run import:publications # only needed after changing the Google Doc
npm run deploy
```

`npm run deploy` runs the `predeploy` script first, which builds the site, then publishes `dist/`
using `gh-pages`. By default it pushes through the repository's `origin` remote. To deploy using
your personal GitHub account while keeping the source remote unchanged, configure a dedicated SSH
host alias:

1. Create an SSH key for the personal account if you do not already have one:

   ```bash
   ssh-keygen -t ed25519 -C "personal GitHub account" -f ~/.ssh/id_ed25519_github_personal
   ```

2. Add the public key (`~/.ssh/id_ed25519_github_personal.pub`) to your personal GitHub account's
   **Settings → SSH and GPG keys**.
3. Add this to `~/.ssh/config`:

   ```sshconfig
   Host github-personal
     HostName github.com
     User git
     IdentityFile ~/.ssh/id_ed25519_github_personal
     IdentitiesOnly yes
   ```

4. Confirm the alias authenticates as the personal account:

   ```bash
   ssh -T git@github-personal
   ```

5. Deploy to the personal account's Pages repository explicitly:

   ```bash
   npm run deploy -- --repo git@github-personal:joellacarman/joellacarman.github.io.git
   ```

The `--repo` option only changes where `gh-pages` pushes the built site; it does not change the
repository's `origin` remote or how you push source commits. The SSH alias selects the account used
for this deployment.

In the repository's **Settings → Pages**, set the source to **Deploy from a branch**, select
`gh-pages` and the `/(root)` folder, then save. Once GitHub Pages finishes publishing, the site is
available at [https://joellacarman.github.io](https://joellacarman.github.io).

The deploy command publishes the built site; it does not commit your source changes. Commit and
push your source changes separately.
