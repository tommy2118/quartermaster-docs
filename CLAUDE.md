# CLAUDE.md

## Project Overview

Quartermaster Docs: A static website

## Stack

- Eleventy 3.1.x (static site generator)
- Tailwind CSS 4.1.x (CSS-first configuration)
- DaisyUI 5.x (component library)
- Stimulus 3.2.x (JavaScript behavior)
- Nunjucks (templating)

Built with [Quartermaster](https://github.com/tommy2118/quartermaster) (spec v1.6.0).

## Key Files

- `eleventy.config.js` : Build configuration, CSS processing, filters
- `src/assets/css/main.css` : Tailwind theme and custom styles
- `src/assets/js/application.js` : Stimulus setup and controller registration
- `src/_data/site.json` : Site metadata (name, description, author, analytics)
- `src/_data/navigation.json` : Navigation structure
- `src/_includes/layouts/base.njk` : Root HTML layout

## Commands

```bash
npm run dev    # Development server (http://localhost:8080)
npm run build  # Production build to dist/
npm run clean  # Remove build artifacts
```

## Conventions

- Layouts in `src/_includes/layouts/`
- Partials in `src/_includes/partials/`
- Stimulus controllers in `src/assets/js/controllers/`
- Controllers named `[name]_controller.js`, registered in `application.js`
- Data files in `src/_data/` as JSON
- Pages use Nunjucks frontmatter with `layout`, `title`, `description`

## Current State

Freshly scaffolded. Ready for content and customization.

## Known Issues

None.
