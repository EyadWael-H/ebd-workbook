
// Checkpoint B — page behaviour.

import { items } from "./items.js";

export function renderItems(list) {
  const container = document.querySelector("#list");
  container.textContent = "";

  for (const item of list) {
    const element = document.createElement("li");
    element.classList.add("stock-line");
    element.textContent = item.name;

    container.append(element);
  }
}

export function matching() {
  return items.filter((item) => item.inStock === false);
}

export function start() {
  renderItems(items);

  document.querySelector("#shortlist").addEventListener("click", () => {
    renderItems(matching());
  });
}
if (typeof window !== "undefined" && window.location.protocol !== "about:") {
  start();
}