/**
 * Single product page
 */

function getQueryId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderProductDetail() {
  const id = getQueryId();
  const product = getProductById(id);
  const container = document.getElementById("productDetail");
  const breadcrumb = document.getElementById("breadcrumbName");

  if (!product || !container) {
    if (container) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:3rem;">
          <p style="color:var(--text-muted);margin-bottom:1rem;">Product not found.</p>
          <a href="products.html" class="btn btn-primary">Browse Products</a>
        </div>
      `;
    }
    return;
  }

  document.title = `${product.name} — ShopEase`;
  if (breadcrumb) breadcrumb.textContent = product.name;

  const oldPriceHtml = product.oldPrice
    ? `<span class="old">${formatPrice(product.oldPrice)}</span>`
    : "";

  container.innerHTML = `
    <div class="product-detail-image">
      ${productImageHtml(product, "product-detail-img")}
    </div>
    <div class="product-detail-info">
      <span class="product-category">${product.category}</span>
      <h1>${product.name}</h1>
      <div class="product-detail-price">${formatPrice(product.price)}${oldPriceHtml}</div>
      <p class="product-detail-desc">${product.desc}</p>
      <div class="product-detail-actions">
        <input type="number" class="qty-input" id="detailQty" min="1" value="1" aria-label="Quantity">
        <button type="button" class="btn btn-primary btn-lg" id="detailAddBtn">Add to Cart</button>
      </div>
    </div>
  `;

  document.getElementById("detailAddBtn")?.addEventListener("click", () => {
    const qty = document.getElementById("detailQty")?.value || 1;
    addToCart(product.id, qty);
    openCart();
  });
}

document.addEventListener("DOMContentLoaded", renderProductDetail);
