(() => {
  const params = new URLSearchParams(window.location.search);
  const validColour = (value) => /^#[0-9a-fA-F]{6}$/.test(value || "");
  const root = document.documentElement;
  const colours = {
    primary: params.get("primary"),
    background: params.get("background"),
    text: params.get("text")
  };
  if (validColour(colours.primary)) root.style.setProperty("--portfolio-primary", colours.primary);
  if (validColour(colours.background)) root.style.setProperty("--portfolio-bg", colours.background);
  if (validColour(colours.text)) root.style.setProperty("--portfolio-text", colours.text);
})();