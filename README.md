# Quartermaster Docs

A static website

## Quick Start

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── _data/              # Global data files (site.json, navigation.json)
├── _includes/
│   ├── layouts/        # Page layouts (base.njk, page.njk)
│   └── partials/       # Reusable components (head, nav, footer, scripts)
├── assets/
│   ├── css/            # Tailwind CSS entry point
│   ├── js/             # Stimulus application and controllers
│   ├── images/         # Image assets
│   └── fonts/          # Web fonts
├── index.njk           # Homepage
└── 404.njk             # 404 page
```

## Development

### Prerequisites

- Node.js 20+

### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:8080) |
| `npm run build` | Build for production |
| `npm run clean` | Remove build artifacts |

### Adding Pages

Create a new `.njk` file in `src/`:

```nunjucks
---
layout: layouts/page.njk
title: Page Title
description: Page description for SEO
---

<p>Your content here.</p>
```

### Styling

Theme tokens are configured in `src/assets/css/main.css` using Tailwind CSS 4's `@theme` directive. DaisyUI components are available via the `@plugin "daisyui"` import.

### JavaScript

Add Stimulus controllers to `src/assets/js/controllers/` and register them in `src/assets/js/application.js`:

```javascript
import MyController from "./controllers/my_controller.js";
application.register("my", MyController);
```

## Deployment

This project includes a GitHub Actions workflow for deployment to GitHub Pages:

1. Enable GitHub Pages in your repository settings
2. Set source to "GitHub Actions"
3. Push to `main` branch to trigger deployment

## License

MIT
