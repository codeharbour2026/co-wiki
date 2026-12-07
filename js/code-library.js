// Code library: live search filter for snippet cards
(function () {
  var input = document.getElementById("snippet-search");
  if (!input) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll(".snippet-card"));
  var count = document.getElementById("snippet-count");
  var empty = document.getElementById("snippet-empty");
  var clear = document.getElementById("snippet-clear");

  function filter() {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (card) {
      var text = card.getAttribute("data-search").toLowerCase();
      // every search word must appear somewhere in the card
      var match = terms.every(function (t) { return text.indexOf(t) !== -1; });
      card.hidden = !match;
      if (match) shown++;
    });
    count.textContent = "Showing " + shown + " of " + cards.length + " snippets";
    empty.hidden = shown !== 0;
  }

  input.addEventListener("input", filter);
  clear.addEventListener("click", function () { input.value = ""; filter(); input.focus(); });
})();
