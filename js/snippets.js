const grid = document.getElementById("snippetGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const snippetCount = document.getElementById("snippetCount");
const resultsLabel = document.getElementById("resultsLabel");
const noResults = document.getElementById("noResults");
const loadError = document.getElementById("loadError");

let snippets = [];

async function loadSnippets() {
  try {
    const response = await fetch("snippets/snippets.json");
    if (!response.ok) throw new Error(`Could not load catalogue: HTTP ${response.status}`);

    snippets = await response.json();
    if (!Array.isArray(snippets)) throw new Error("The snippet catalogue must be a JSON array.");

    populateCategories();
    displaySnippets();
  } catch (error) {
    console.error("Code Library error:", error);
    grid.innerHTML = "";
    loadError.hidden = false;
    resultsLabel.textContent = "Could not load snippets";
    snippetCount.textContent = "0";
  }
}

function populateCategories() {
  const categories = [...new Set(snippets.map(item => item.category).filter(Boolean))].sort();

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  }
}

function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text ?? "";
  return element;
}

function displaySnippets() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = snippets.filter(item => {
    const searchable = [
      item.name, item.description, item.language, item.category, item.difficulty
    ].join(" ").toLowerCase();

    return searchable.includes(search) &&
      (category === "all" || item.category === category);
  });

  grid.innerHTML = "";

  for (const item of filtered) {
    const card = createTextElement("article", "snippet-card");
    const top = createTextElement("div", "card-top");
    top.append(
      createTextElement("span", "category", (item.category || "General").toUpperCase()),
      createTextElement("span", "language", (item.language || "Code").toUpperCase())
    );

    const icon = createTextElement("div", "card-icon", item.icon || "💻");
    const title = createTextElement("h3", "", item.name || "Untitled snippet");
    const description = createTextElement("p", "", item.description || "No description provided.");

    const details = createTextElement("div", "card-details");
    details.append(
      createTextElement("span", "", item.difficulty || "Unrated"),
      createTextElement("span", "", item.category || "General")
    );

    const download = document.createElement("a");
    download.className = "download-button";
    download.href = item.file || "#";
    download.download = "";
    download.append(
      createTextElement("span", "", "Download snippet"),
      createTextElement("span", "", "↓")
    );

    if (!item.file) {
      download.removeAttribute("download");
      download.setAttribute("aria-disabled", "true");
      download.addEventListener("click", event => event.preventDefault());
    }

    card.append(top, icon, title, description, details, download);
    grid.appendChild(card);
  }

  snippetCount.textContent = String(filtered.length);
  resultsLabel.textContent = `Showing ${filtered.length} of ${snippets.length} snippets`;
  noResults.hidden = filtered.length !== 0;
}

searchInput.addEventListener("input", displaySnippets);
categoryFilter.addEventListener("change", displaySnippets);

loadSnippets();
