# CO Wiki starter

A static, self-hostable starter for CO Wiki.

## Pages
- `index.html` — homepage
- `terminology.html` — computer terminology
- `how-it-works.html` — deeper technology explanations
- `code-library.html` — reusable code snippets
- `templates.html` — website and project templates

## Run it locally
You can open `index.html` directly in a browser for a quick preview.

For a local web server, open a terminal in this folder and run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Self-host later
Copy this folder to your home server and serve it with Nginx or another static web server. Keep the site files and content in a folder you control, and back them up.

## Current limitations
This is a visual starter, not a finished application:
- Search is a placeholder.
- Content entries are not connected yet.
- There is no login or admin editor.
- The template customiser and code-copy catalogue are planned features.

The four sections are separate pages and can be developed independently.
