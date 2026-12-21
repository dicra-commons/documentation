# DiCRA Documentation

<div align="center">
  <table>
    <tr>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="static/img/img_2.png" alt="NABARD" height="70" />
      </td>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="static/img/img.png" alt="UNDP" height="70" />
      </td>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="static/img/img_1.png" alt="DiCRA" height="70" />
      </td>
    </tr>
  </table>
</div>

DiCRA documentation site built with Docusaurus, featuring a multi-level hierarchy, light/dark themes, and local search.

## Prerequisites

- Node.js 20+
- npm 9+

## Install dependencies

```bash
npm install
```

## Environment

Copy `.env.example` to `.env` and adjust values as needed.

```bash
cp .env.example .env
```

Supported variables:

- `PORT`: Port for `npm run serve` (default: 3000)

## Local development

```bash
npm start
```

## Update documentation

- Add or edit docs in `docs/`.
- Update the sidebar structure in `sidebars.ts`.
- Update site config in `docusaurus.config.ts`.

## Build for production

```bash
npm run build
```

## Serve the production build

```bash
npm run serve
```

If you need the raw Docusaurus serve command without `.env`, use:

```bash
npm run serve:raw
```

## Search

Local search is enabled via `@easyops-cn/docusaurus-search-local`.

## Building for production and pre-prod

There are two build targets. The site address and base path of each are set in
`docusaurus.config.ts` and chosen by the build command.

    npm run build:prod       # build/           for https://dicra.nabard.org/docs/
    npm run build:preprod    # build-preprod/   for https://docs.dicra-pre-prod.dev2prod.co/

Each command ends with a check (`scripts/build.mjs`). It stops when the home page does not load
its files from the target's base path, when the sitemap lists another site, or when any file
contains an address of the retired Azure hosting. Publish only a build that passed the check,
and publish each folder only to its own target.

Screenshots in the guides are written as markdown images (`![](/img/...)`) so that they resolve
under any base path. A raw `<img src="/img/...">` tag breaks under `/docs/`.
