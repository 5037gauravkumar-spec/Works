# ShopEase — Professional E-commerce Website

A complete static e-commerce website with:

- Home, Products, Product detail, About, Contact, Checkout pages  
- Product catalog (easy to edit)  
- Shopping cart with **manual quantity typing** (not only +1/−1)  
- Checkout form: name, email, phone, address, business name, city, state, PIN, notes  
- Order sent to **WhatsApp** with all customer + order details  
- Free hosting on **GitHub Pages**  
- Responsive, professional design  

---

## Quick start (view locally)

1. Open the folder `ecommerce-site` on your computer.
2. Open `index.html` in a browser (double-click or drag into Chrome/Firefox).

Or use a simple local server:

```bash
# From inside the ecommerce-site folder
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000` (or the port shown).

---

## Customize before going live

### 1. Your WhatsApp number

Edit these two files and replace the number with yours:

- `js/checkout.js` → `WHATSAPP_NUMBER = "919876543210"`
- `contact.html` → search for `919876543210` in the script

**Format:** country code + number, **no** `+` or spaces.  
Example for India: `919876543210`  
Example for US: `15551234567`

### 2. Products

Edit `js/products.js`. Each product looks like:

```js
{
  id: 1,
  name: "Product Name",
  category: "electronics",  // electronics | fashion | home | accessories
  price: 1499,
  oldPrice: 2499,           // or null if no discount
  desc: "Short description...",
  icon: "🎧",               // emoji as image (no external files needed)
  badge: "Sale"             // or null
}
```

Add, remove, or change items. Keep `id` unique.

### 3. Brand & contact text

Search and replace across HTML files:

- `ShopEase` / `ShopEase` → your store name  
- `hello@shopease.example` → your email  
- `+91 98765 43210` → your phone  
- Footer address / location  

### 4. Categories

Categories used: `electronics`, `fashion`, `home`, `accessories`.  
To add more, update the filter options in `products.html` and use the same value in product `category`.

---

## Host for free on GitHub Pages

1. Create a free [GitHub](https://github.com) account if you don’t have one.
2. Create a **new repository** (e.g. `shopease` or `my-store`).  
   - Public is fine for free Pages.
3. Upload all files from the `ecommerce-site` folder into the repo:
   - Either drag-and-drop in the GitHub website, or use Git:
   ```bash
   git init
   git add .
   git commit -m "Initial ShopEase store"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
4. In the repo on GitHub: **Settings → Pages**.
5. Under “Source”, choose **Deploy from a branch**.
6. Branch: `main`, folder: `/ (root)`. Save.
7. Wait 1–2 minutes. Your site will be at:  
   `https://YOUR_USERNAME.github.io/YOUR_REPO/`

If you use a custom domain later, you can set it in the same Pages settings.

---

## How customers order

1. Browse products and type the **exact quantity** in the number box.  
2. Click **Add to Cart**.  
3. Open cart → **Proceed to Checkout**.  
4. Fill name, email, phone, address, business name (optional), city, state, PIN, notes.  
5. Click **Place Order via WhatsApp**.  
6. WhatsApp opens with a ready message containing all details and order lines. Customer only needs to send it.

You receive the message on WhatsApp and can confirm stock, shipping, and payment.

---

## File structure

```
ecommerce-site/
├── index.html          # Home
├── products.html       # All products + filters
├── product.html        # Single product (?id=1)
├── checkout.html       # Form + WhatsApp order
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── products.js     # Product list (edit this)
│   ├── cart.js
│   ├── main.js
│   ├── products-page.js
│   ├── product-detail.js
│   └── checkout.js     # WhatsApp number here
└── README.md
```

---

## Tips

- Cart is saved in the browser (localStorage). Clearing site data clears the cart.
- No backend or payment gateway required — ideal for WhatsApp-based selling.
- You can later replace emoji “images” with real photos by changing the product card HTML/CSS if you prefer.

Enjoy your store!
