(() => {
  "use strict";

  const grid = document.getElementById("templateGrid");
  const search = document.getElementById("templateSearch");
  const count = document.getElementById("templateCount");
  const error = document.getElementById("templateError");
  const filterButtons = [...document.querySelectorAll(".filter-chip")];
  const primaryInput = document.getElementById("primaryColour");
  const backgroundInput = document.getElementById("backgroundColour");
  const textInput = document.getElementById("textColour");
  const preview = document.getElementById("portfolioPreview");
  const downloadButton = document.getElementById("downloadTemplate");
  const downloadStatus = document.getElementById("downloadStatus");
  const defaultColours = { primary: "#159a78", background: "#101b30", text: "#f3f6fb" };
  let templates = [];
  let activeFilter = "All";
  let colours = { ...defaultColours };

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function cardMarkup(item) {
    const available = item.status === "Available";
    return `
      <article class="template-product">
        <div class="product-art" aria-hidden="true">
          <div class="art-browser">
            <div class="art-bar"><i></i><i></i><i></i></div>
            <div class="art-content">
              <div class="art-lines"><b></b><b></b><span></span><span></span></div>
              <div class="art-photo"></div>
            </div>
          </div>
        </div>
        <div class="product-info">
          <div class="product-meta"><span class="product-category">${escapeHTML(item.category)}</span><span class="product-status ${available ? "" : "soon"}">${escapeHTML(item.status)}</span></div>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <div class="product-bottom"><span class="product-detail">${escapeHTML(item.style)}</span><button class="product-action" type="button" data-template-id="${escapeHTML(item.id)}" ${available ? "" : "disabled"}>${available ? "Preview & customise →" : "In the workshop"}</button></div>
        </div>
      </article>`;
  }

  function render() {
    const query = (search.value || "").trim().toLowerCase();
    const filtered = templates.filter((item) => {
      const matchesCategory = activeFilter === "All" || item.category === activeFilter;
      const matchesSearch = [item.name, item.description, item.category, item.style].join(" ").toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    count.textContent = filtered.length + (filtered.length === 1 ? " template" : " templates");
    grid.innerHTML = filtered.length ? filtered.map(cardMarkup).join("") : '<p class="store-empty">No templates match that search. Try another term or category.</p>';
  }

  function setColours(next, updateInputs = true) {
    colours = { ...colours, ...next };
    if (updateInputs) {
      primaryInput.value = colours.primary;
      backgroundInput.value = colours.background;
      textInput.value = colours.text;
    }
    document.getElementById("primaryHex").textContent = colours.primary.toUpperCase();
    document.getElementById("backgroundHex").textContent = colours.background.toUpperCase();
    document.getElementById("textHex").textContent = colours.text.toUpperCase();
    const params = new URLSearchParams({
      embed: "1",
      primary: colours.primary,
      background: colours.background,
      text: colours.text
    });
    preview.src = "templates/developer-portfolio/index.html?" + params.toString();
    document.querySelectorAll(".scheme-swatch").forEach((button) => {
      const selected = button.dataset.primary.toLowerCase() === colours.primary.toLowerCase()
        && button.dataset.background.toLowerCase() === colours.background.toLowerCase()
        && button.dataset.text.toLowerCase() === colours.text.toLowerCase();
      button.classList.toggle("selected", selected);
    });
  }

  async function downloadStandalone() {
    downloadButton.disabled = true;
    downloadButton.textContent = "Preparing download…";
    downloadStatus.textContent = "Building your customised HTML file…";
    try {
      const base = "templates/developer-portfolio/";
      const [htmlResponse, cssResponse, jsResponse] = await Promise.all([
        fetch(base + "index.html"),
        fetch(base + "style.css"),
        fetch(base + "script.js")
      ]);
      if (!htmlResponse.ok || !cssResponse.ok || !jsResponse.ok) {
        throw new Error("The template source files could not be loaded.");
      }
      let html = await htmlResponse.text();
      const css = await cssResponse.text();
      const script = await jsResponse.text();
      const colourOverride = ":root{--portfolio-primary:" + colours.primary + ";--portfolio-bg:" + colours.background + ";--portfolio-text:" + colours.text + ";}";
      html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n" + colourOverride + "\n</style>");
      html = html.replace('<script src="script.js" defer></script>', "<script>\n" + script + "\n</script>");
      html = html.replace(/\s*<meta name="template-preview" content="true">/, "");
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "developer-portfolio.html";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      downloadStatus.textContent = "Your customised developer-portfolio.html is ready. Open it in a browser or edit the HTML.";
    } catch (err) {
      downloadStatus.textContent = "Download failed: " + err.message + " Try refreshing the page.";
    } finally {
      downloadButton.disabled = false;
      downloadButton.innerHTML = 'Download website <span>↓</span>';
    }
  }

  async function init() {
    try {
      const response = await fetch("data/templates.json");
      if (!response.ok) throw new Error("Catalogue request failed");
      templates = await response.json();
      render();
    } catch (err) {
      grid.innerHTML = "";
      error.hidden = false;
      count.textContent = "Catalogue unavailable";
    }
  }

  search.addEventListener("input", render);
  filterButtons.forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    render();
  }));
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-template-id]");
    if (!button || button.disabled) return;
    document.getElementById("customiser").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  [primaryInput, backgroundInput, textInput].forEach((input) => {
    input.addEventListener("input", () => {
      setColours({
        primary: primaryInput.value,
        background: backgroundInput.value,
        text: textInput.value
      });
    });
  });
  document.querySelectorAll(".scheme-swatch").forEach((button) => {
    button.addEventListener("click", () => setColours({
      primary: button.dataset.primary,
      background: button.dataset.background,
      text: button.dataset.text
    }));
  });
  document.getElementById("resetTemplate").addEventListener("click", () => setColours(defaultColours));
  downloadButton.addEventListener("click", downloadStandalone);
  setColours(defaultColours);
  init();
})();