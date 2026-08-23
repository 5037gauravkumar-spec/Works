/**
 * Main UI — cart drawer, mobile menu, product cards
 */

function createProductCard(product) {
  const oldPriceHtml = product.oldPrice
    ? `<span class="old">${formatPrice(product.oldPrice)}</span>`
    : "";
  const badgeHtml = product.badge
    ? `<span class="product-badge">${product.badge}</span>`
    : "";

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          ${productImageHtml(product, "product-img")}
        </a>
        ${badgeHtml}
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-price">${formatPrice(product.price)}${oldPriceHtml}</div>
        <div class="product-actions">
          <input type="number" class="qty-input" min="1" value="1" 
                 aria-label="Quantity for ${product.name}" id="qty-${product.id}">
          <button type="button" class="btn btn-primary" onclick="handleAddToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

function handleAddToCart(productId) {
  const input = document.getElementById(`qty-${productId}`);
  const qty = input ? input.value : 1;
  addToCart(productId, qty);
  if (input) input.value = 1;
  openCart();
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function initCartDrawer() {
  document.getElementById("cartBtn")?.addEventListener("click", openCart);
  document.getElementById("cartClose")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
  nav.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function renderFeatured() {
  const el = document.getElementById("featuredProducts");
  if (!el) return;
  // Show first 4 products as featured
  const featured = PRODUCTS.slice(0, 4);
  el.innerHTML = featured.map(createProductCard).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initCartDrawer();
  initMobileMenu();
  updateCartUI();
  renderFeatured();
});
