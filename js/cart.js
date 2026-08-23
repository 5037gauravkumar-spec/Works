/**
 * Cart — stored in localStorage. Supports manual quantity entry.
 */
const CART_KEY = "shopease_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty) {
  qty = Math.max(1, parseInt(qty, 10) || 1);
  const product = getProductById(productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      image: product.image || null,
      qty: qty
    });
  }
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  qty = parseInt(qty, 10);
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  if (isNaN(qty) || qty < 1) {
    removeFromCart(productId);
    return;
  }
  item.qty = qty;
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  const itemsEl = document.getElementById("cartItems");
  if (!countEl) return;

  const cart = getCart();
  const count = getCartCount();
  const total = getCartTotal();

  countEl.textContent = count;
  if (totalEl) totalEl.textContent = formatPrice(total);

  if (itemsEl) {
    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    } else {
      itemsEl.innerHTML = cart.map(item => {
        const thumb = item.image
          ? `<img src="${item.image}" alt="" onerror="this.outerHTML='<span>${item.icon || "📦"}</span>'">`
          : `<span>${item.icon || "📦"}</span>`;
        return `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img">${thumb}</div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="price">${formatPrice(item.price)} each</div>
            <div class="cart-item-qty">
              <input type="number" min="1" value="${item.qty}" 
                     aria-label="Quantity for ${item.name}"
                     onchange="updateCartQty(${item.id}, this.value)"
                     oninput="if(this.value!=='') updateCartQty(${item.id}, this.value)">
              <button type="button" class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
          <div class="cart-item-total">${formatPrice(item.price * item.qty)}</div>
        </div>
      `;
      }).join("");
    }
  }

  // Update checkout button state if present
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    if (cart.length === 0) {
      checkoutBtn.classList.add("disabled");
      checkoutBtn.style.pointerEvents = "none";
      checkoutBtn.style.opacity = "0.6";
    } else {
      checkoutBtn.classList.remove("disabled");
      checkoutBtn.style.pointerEvents = "";
      checkoutBtn.style.opacity = "";
    }
  }
}
