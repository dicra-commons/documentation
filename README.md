# DiCRA Documentation

<div align="center">
  <table>
    <tr>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="docs-site/static/img/img_2.png" alt="NABARD" height="70" />
      </td>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="docs-site/static/img/img.png" alt="UNDP" height="70" />
      </td>
      <td align="center" bgcolor="#1c2235" style="padding: 12px 18px;">
        <img src="docs-site/static/img/img_1.png" alt="DiCRA" height="70" />
      </td>
    </tr>
  </table>
</div>

Source of the DiCRA documentation site, live at [dicra.nabard.org/docs](https://dicra.nabard.org/docs/).

## Architecture

```mermaid
flowchart LR
    md[Markdown in docs-site/docs] --> build[Docusaurus build] --> site[Static site] --> user[Browser]
    build --> index[Search index] --> site
```

The site is static. Docusaurus turns the Markdown files into pages and builds the search index at the same time, so search works without a server.

| Folder | What it holds |
|---|---|
| `docs-site/docs` | the pages, grouped by topic |
| `docs-site/src` | home page and styles |
| `docs-site/static` | images |
| `docs-site/scripts` | build script with checks for each target |

## Technology stack

| Area | Used |
|---|---|
| Generator | Docusaurus 3.9 |
| Language | TypeScript, MDX, React 19 |
| Search | docusaurus-search-local |

## Prerequisites

- Node.js 20+
- npm 9+

## Install dependencies

```bash
cd docs-site
npm install
```

## Local development

```bash
npm start
```

## Update documentation

- Add or edit docs in `docs-site/docs/`.
- Update the sidebar structure in `docs-site/sidebars.ts`.
- Update site config in `docs-site/docusaurus.config.ts`.

## Build for production

```bash
npm run build
```

## Serve the production build

```bash
npm run serve
```

## Licence

The code is under the [MIT licence](LICENSE). Names, logos, fonts and third party data keep their own terms.
