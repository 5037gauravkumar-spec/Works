/**
 * Checkout — form validation and WhatsApp order redirect
 *
 * IMPORTANT: Change WHATSAPP_NUMBER to your number.
 * Format: country code + number, no + or spaces. Example: 919876543210 for India.
 */
const WHATSAPP_NUMBER = "919876543210";

function renderOrderSummary() {
  const cart = getCart();
  const summaryItems = document.getElementById("summaryItems");
  const subtotalEl = document.getElementById("summarySubtotal");
  const totalEl = document.getElementById("summaryTotal");
  const formSection = document.querySelector(".checkout-layout");
  const emptyEl = document.getElementById("emptyCheckout");

  if (cart.length === 0) {
    if (formSection) formSection.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (formSection) formSection.hidden = false;
  if (emptyEl) emptyEl.hidden = true;

  const total = getCartTotal();
  if (summaryItems) {
    summaryItems.innerHTML = cart
      .map(
        item => `
      <div class="summary-item">
        <span class="name">${item.name}</span>
        <span class="qty">× ${item.qty}</span>
        <span>${formatPrice(item.price * item.qty)}</span>
      </div>
    `
      )
      .join("");
  }
  if (subtotalEl) subtotalEl.textContent = formatPrice(total);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function buildWhatsAppMessage(formData) {
  const cart = getCart();
  const lines = [
    "*New Order — ShopEase*",
    "",
    "*Customer Details*",
    `Name: ${formData.fullName}`,
    formData.businessName ? `Business: ${formData.businessName}` : null,
    `Email: ${formData.email}`,
    `Phone: ${formData.phone}`,
    `Address: ${formData.address}`,
    `City: ${formData.city}`,
    `State: ${formData.state}`,
    `PIN: ${formData.pincode}`,
    formData.notes ? `Notes: ${formData.notes}` : null,
    "",
    "*Order Items*"
  ].filter(Boolean);

  cart.forEach((item, i) => {
    lines.push(
      `${i + 1}. ${item.name} × ${item.qty} = ${formatPrice(item.price * item.qty)}`
    );
  });

  lines.push("");
  lines.push(`*Total: ${formatPrice(getCartTotal())}*`);
  lines.push("");
  lines.push("_Please confirm availability and shipping. Thank you!_");

  return lines.join("\n");
}

function placeOrder(e) {
  e.preventDefault();
  const cart = getCart();
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const form = e.target;
  const formData = {
    fullName: form.fullName.value.trim(),
    businessName: form.businessName.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    address: form.address.value.trim(),
    city: form.city.value.trim(),
    state: form.state.value.trim(),
    pincode: form.pincode.value.trim(),
    notes: form.notes.value.trim()
  };

  if (!formData.fullName || !formData.email || !formData.phone || !formData.address ||
      !formData.city || !formData.state || !formData.pincode) {
    alert("Please fill in all required fields.");
    return;
  }

  const message = buildWhatsAppMessage(formData);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  // Optional: clear cart after opening WhatsApp
  // clearCart();

  window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrderSummary();
  const form = document.getElementById("checkoutForm");
  if (form) form.addEventListener("submit", placeOrder);
});
