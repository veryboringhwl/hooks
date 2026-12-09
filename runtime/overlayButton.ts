export function button(
  label: string,
  primary: boolean,
  fontSize: string,
  onClick: () => void
): HTMLButtonElement {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  Object.assign(element.style, {
    padding: primary ? "6px 14px" : "6px 12px",
    border: primary ? "0" : "1px solid rgba(255,255,255,.2)",
    borderRadius: "999px",
    background: primary ? "var(--spice-button, #1db954)" : "transparent",
    color: primary ? "var(--spice-text, #000)" : "var(--spice-subtext, #b8b8c0)",
    cursor: "pointer",
    fontSize,
    fontWeight: "700"
  });
  element.addEventListener("click", onClick);
  return element;
}
