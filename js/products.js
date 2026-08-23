/**
 * Product catalog — edit this list to add/remove/update products.
 *
 * image: path to your photo in the images/ folder
 *   Put your files as: images/product-1.jpg, product-2.jpg, ... product-12.jpg
 *   (jpg, png, or webp all work — just match the path below)
 * icon: emoji fallback if the image file is missing
 * category: electronics | fashion | home | accessories
 */
const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Bluetooth Earbuds",
    category: "electronics",
    price: 1499,
    oldPrice: 2499,
    desc: "True wireless earbuds with noise isolation, 24h battery, and compact charging case. Perfect for work and travel.",
    image: "images/product-1.jpg",
    icon: "🎧",
    badge: "Sale"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    category: "electronics",
    price: 2999,
    oldPrice: 3999,
    desc: "Track heart rate, steps, sleep and workouts. Water-resistant with long battery life and smartphone notifications.",
    image: "images/product-2.jpg",
    icon: "⌚",
    badge: "Popular"
  },
  {
    id: 3,
    name: "Premium Cotton T-Shirt",
    category: "fashion",
    price: 599,
    oldPrice: null,
    desc: "Soft 100% cotton tee. Regular fit, available in multiple colours. Comfortable for everyday wear.",
    image: "images/product-3.jpg",
    icon: "👕",
    badge: null
  },
  {
    id: 4,
    name: "Leather Laptop Bag",
    category: "accessories",
    price: 2499,
    oldPrice: 3199,
    desc: "Genuine leather laptop bag with padded compartment for 15\" laptops. Stylish and durable for office use.",
    image: "images/product-4.jpg",
    icon: "💼",
    badge: "Sale"
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug Set",
    category: "home",
    price: 799,
    oldPrice: null,
    desc: "Set of 4 ceramic mugs. Microwave and dishwasher safe. Elegant design for home or office.",
    image: "images/product-5.jpg",
    icon: "☕",
    badge: null
  },
  {
    id: 6,
    name: "Portable Power Bank 20000mAh",
    category: "electronics",
    price: 1299,
    oldPrice: 1799,
    desc: "Fast-charging power bank with dual USB ports. Charges phones and tablets multiple times.",
    image: "images/product-6.jpg",
    icon: "🔋",
    badge: "Sale"
  },
  {
    id: 7,
    name: "Classic Denim Jacket",
    category: "fashion",
    price: 1899,
    oldPrice: 2499,
    desc: "Timeless denim jacket with a modern cut. Durable fabric, perfect for casual and layered looks.",
    image: "images/product-7.jpg",
    icon: "🧥",
    badge: null
  },
  {
    id: 8,
    name: "LED Desk Lamp",
    category: "home",
    price: 999,
    oldPrice: null,
    desc: "Adjustable LED desk lamp with 3 brightness levels and USB charging port. Eye-friendly light for study and work.",
    image: "images/product-8.jpg",
    icon: "💡",
    badge: "New"
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    category: "accessories",
    price: 649,
    oldPrice: 899,
    desc: "750ml insulated bottle keeps drinks cold for 24h or hot for 12h. Leak-proof and BPA-free.",
    image: "images/product-9.jpg",
    icon: "🧴",
    badge: "Sale"
  },
  {
    id: 10,
    name: "Wireless Mouse",
    category: "electronics",
    price: 499,
    oldPrice: null,
    desc: "Ergonomic wireless mouse with silent clicks and long battery life. Compatible with Windows and Mac.",
    image: "images/product-10.jpg",
    icon: "🖱️",
    badge: null
  },
  {
    id: 11,
    name: "Scented Candle Set",
    category: "home",
    price: 899,
    oldPrice: 1199,
    desc: "Set of 3 soy wax candles with natural fragrances. Long burn time for a calm home atmosphere.",
    image: "images/product-11.jpg",
    icon: "🕯️",
    badge: null
  },
  {
    id: 12,
    name: "Canvas Backpack",
    category: "accessories",
    price: 1599,
    oldPrice: null,
    desc: "Durable canvas backpack with laptop sleeve and multiple pockets. Ideal for daily commute and travel.",
    image: "images/product-12.jpg",
    icon: "🎒",
    badge: "Popular"
  }
];

function formatPrice(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

/** HTML for product image — uses photo if available, falls back to emoji */
function productImageHtml(product, className) {
  const cls = className ? ` class="${className}"` : "";
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}"${cls} loading="lazy" onerror="this.style.display='none';this.nextElementSibling&&(this.nextElementSibling.style.display='flex');">
            <span class="img-fallback" style="display:none">${product.icon || "📦"}</span>`;
  }
  return `<span class="img-fallback">${product.icon || "📦"}</span>`;
}
