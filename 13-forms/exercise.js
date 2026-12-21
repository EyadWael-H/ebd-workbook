
// 13-forms — your work goes in this file.

export function readForm() {
  return {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value)
  };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");
  list.textContent = "";

  for (const item of items) {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const priceTag = document.createElement("p");
    priceTag.classList.add("price");
    priceTag.textContent = `${item.price} EGP`;

    card.append(heading, priceTag);
    list.append(card);
  }
}

export function wireForm() {
  const items = [];
  const form = document.querySelector("#product-form");
  const errorLine = document.querySelector("#error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const item = readForm();

    if (!item.name) {
      errorLine.textContent = "Give the product a name.";
      return;
    }

    if (!Number.isFinite(item.price) || item.price <= 0) {
      errorLine.textContent = "Give the product a price.";
      return;
    }

    errorLine.textContent = "";
    items.push(item);
    renderList(items);
    clearForm();
  });
}
