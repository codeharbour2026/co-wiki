CO Wiki terminology files

Files:
- terminology.html: replace your current terminology.html with this page.
- data/terminology.json: 45 starter terminology entries.
- js/terminology.js: loads, searches, filters and renders entries.
- css/terminology.css: styles this page using tw- prefixed class names.

Important:
1. Keep your existing css/style.css. Do not replace it with terminology.css.
2. Keep the link to css/style.css in terminology.html. terminology.css is an extra page-specific stylesheet.
3. Run a local server from the CO Wiki project root:
   python3 -m http.server 8080
4. Open http://localhost:8080/terminology.html

If your existing header/footer uses different class names, the page still works; those parts may simply use your site's default styling.
