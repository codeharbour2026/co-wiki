const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const snippetCards = document.querySelectorAll(".snippet-card");
const snippetCount = document.getElementById("snippetCount");
const noResults = document.getElementById("noResults");

function filterSnippets() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    let visible = 0;

    snippetCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;
        const matchesSearch = text.includes(search);
        const matchesCategory = category === "all" || cardCategory === category;
        const show = matchesSearch && matchesCategory;

        card.style.display = show ? "flex" : "none";
        if (show) visible++;
    });

    snippetCount.textContent = visible;
    noResults.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterSnippets);
categoryFilter.addEventListener("change", filterSnippets);
filterSnippets();
