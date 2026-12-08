const termGrid = document.getElementById("termGrid");
const termSearch = document.getElementById("termSearch");
const termCategory = document.getElementById("termCategory");
const termCount = document.getElementById("termCount");
const termEmpty = document.getElementById("termEmpty");
const termError = document.getElementById("termError");

let terminology = [];

async function loadTerminology() {
  try {
    const response = await fetch("data/terminology.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    terminology = await response.json();
    populateCategories();
    renderTerms();
  } catch (error) {
    console.error("Terminology could not be loaded:", error);
    termGrid.innerHTML = "";
    termError.hidden = false;
    termCount.textContent = "0 terms";
  }
}

function populateCategories() {
  const categories = [...new Set(terminology.map(item => item.category))].sort();

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    termCategory.appendChild(option);
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderTerms() {
  const query = termSearch.value.trim().toLowerCase();
  const selectedCategory = termCategory.value;

  const filtered = terminology.filter(item => {
    const searchableText = [
      item.term,
      item.fullName,
      item.category,
      item.definition,
      item.details,
      item.example,
      ...(item.related || [])
    ].join(" ").toLowerCase();

    return searchableText.includes(query) &&
      (selectedCategory === "all" || item.category === selectedCategory);
  });

  termGrid.innerHTML = "";

  for (const item of filtered) {
    const card = makeElement("article", "tw-card");
    const top = makeElement("div", "tw-card-top");
    top.append(
      makeElement("span", "tw-category", item.category),
      makeElement("span", "tw-id", item.id.toUpperCase())
    );

    const title = makeElement("h2", "tw-term", item.term);
    const fullName = makeElement("p", "tw-full-name", item.fullName);
    const definition = makeElement("p", "tw-definition", item.definition);

    const details = makeElement("details", "tw-details");
    const summary = makeElement("summary", "", "More information");
    const detailText = makeElement("p", "tw-detail-text", item.details);
    const exampleHeading = makeElement("h3", "tw-small-heading", "Example");
    const example = makeElement("p", "tw-example", item.example);
    const relatedHeading = makeElement("h3", "tw-small-heading", "Related terms");
    const related = makeElement("p", "tw-related", (item.related || []).join(" · "));

    details.append(summary, detailText, exampleHeading, example, relatedHeading, related);
    card.append(top, title, fullName, definition, details);
    termGrid.appendChild(card);
  }

  termCount.textContent = `${filtered.length} of ${terminology.length} terms`;
  termEmpty.hidden = filtered.length !== 0;
}

termSearch.addEventListener("input", renderTerms);
termCategory.addEventListener("change", renderTerms);

loadTerminology();
