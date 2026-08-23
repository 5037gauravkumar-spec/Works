/**
 * Products page — filter, search, sort
 */

function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = "";
    if (noResults) noResults.hidden = false;
    return;
  }
  if (noResults) noResults.hidden = true;
  grid.innerHTML = list.map(createProductCard).join("");
}

function getFilteredProducts() {
  const search = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  const category = document.getElementById("categoryFilter")?.value || "all";
  const sort = document.getElementById("sortFilter")?.value || "default";

  let list = PRODUCTS.filter(p => {
    const matchCat = category === "all" || p.category === category;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.desc.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  if (sort === "price-low") list = [...list].sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list = [...list].sort((a, b) => b.price - a.price);
  else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function applyFilters() {
  renderProducts(getFilteredProducts());
}

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("searchInput");
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sortFilter");

  search?.addEventListener("input", applyFilters);
  category?.addEventListener("change", applyFilters);
  sort?.addEventListener("change", applyFilters);

  renderProducts(PRODUCTS);
});
