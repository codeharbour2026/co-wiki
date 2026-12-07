function demoSearch(event) {
  event.preventDefault();
  const query = document.getElementById("site-search").value.trim();
  const message = document.getElementById("search-message");
  message.textContent = query
    ? `Search for “${query}” will work once the CO Wiki content index is connected.`
    : "Type something to search CO Wiki.";
  return false;
}
