# Co-Wiki Tech Hub

A drop-in, static HTML/CSS/JavaScript resource directory.

## Editing the directory

Open `js/tech-hub.js` and add an object to the `resources` array:

```js
{name:"Example Tool",category:"homelab",icon:"EX",description:"A short explanation.",url:"https://example.com/"}
```

Available categories: `linux`, `raspberry-pi`, `homelab`, `hardware`, `websites`.

The page uses no framework, build step, database or API keys. Search and category filters run in the browser.