app.js
 
const products = [
  {
    id: "phone1",
    name: "Nova X Pro Smartphone",
    category: "Phones",
    price: 699,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",
    description: "Modern smartphone with advanced camera."
  },
  {
    id: "laptop1",
    name: "UltraBook Laptop",
    category: "Computers",
    price: 899,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description: "Powerful laptop for work and study."
  },
  {
    id: "headphones1",
    name: "Wireless Headphones",
    category: "Audio",
    price: 89,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Enjoy quality wireless audio."
  },
  {
    id: "watch1",
    name: "Orbit Smart Watch",
    category: "Wearables",
    price: 149,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Smart wearable for everyday use."
  },
  {
    id: "tablet1",
    name: "Helix Tablet 11",
    category: "Computers",
    price: 429,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    description: "Portable tablet for entertainment."
  },
  {
    id: "speaker1",
    name: "Bluetooth Speaker",
    category: "Audio",
    price: 59,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Portable wireless sound system."
  },
  {
    id: "power1",
    name: "Power Bank 20000mAh",
    category: "Accessories",
    price: 49,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
    description: "Portable power for your devices."
  },
  {
    id: "charger1",
    name: "USB-C Fast Charger",
    category: "Accessories",
    price: 29,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
    description: "Fast charging for compatible devices."
  }
];


let cart = JSON.parse(localStorage.getItem("helixCart") || "{}");

function formatMoney(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: HELIX_CONFIG.currency
  }).format(amount);
}

function displayProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    const matchesCategory =
      category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const container = document.getElementById("products");

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  container.innerHTML = filtered.map(product => `
    <div class="product">
      <div class="product-image">${product.icon}</div>
      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="price">${formatMoney(product.price)}</span>
          <button class="add-btn" onclick="addToCart('${product.id}')">Add +</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  toggleCart(true);
}

function saveCart() {
  localStorage.setItem("helixCart", JSON.stringify(cart));
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  document.getElementById("cart-count").textContent = count;
}

function renderCart() {
  const container = document.getElementById("cart-items");
  let subtotal = 0;
  const entries = Object.entries(cart).filter(([id, quantity]) =>
    products.some(p => p.id === id) && quantity > 0
  );

  if (entries.length === 0) {
    container.innerHTML = "<p>Your shopping cart is empty.</p>";
  } else {
    container.innerHTML = entries.map(([id, quantity]) => {
      const product = products.find(p => p.id === id);
      const total = product.price * quantity;
      subtotal += total;
      return `
        <div class="cart-item">
          <div>
            <b>${product.name}</b>
            <small>${formatMoney(product.price)} each</small>
            <small>Quantity: ${quantity}</small>
          </div>
          <div>
            <b>${formatMoney(total)}</b><br>
            <button onclick="changeQuantity('${id}', -1)">−</button>
            <button onclick="changeQuantity('${id}', 1)">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("subtotal").textContent = formatMoney(subtotal);
  document.getElementById("checkout").disabled = entries.length === 0;
}

function changeQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

function toggleCart(forceOpen) {
  const panel = document.getElementById("cart-panel");
  const overlay = document.getElementById("cart-overlay");
  const shouldOpen = forceOpen === true
    ? true
    : !panel.classList.contains("open");
  panel.classList.toggle("open", shouldOpen);
  overlay.classList.toggle("open", shouldOpen);
}

async function checkout() {
  const message = document.getElementById("checkout-message");

  if (!Object.keys(cart).length) {
    message.textContent = "Your cart is empty.";
    return;
  }

  const api = HELIX_CONFIG.checkoutApiUrl;

  if (!api || api.includes("YOUR-WORKER-NAME")) {
    message.textContent = "Online checkout has not been configured yet.";
    return;
  }

  const button = document.getElementById("checkout");
  button.disabled = true;
  button.textContent = "Connecting to secure checkout...";

  try {
    const response = await fetch(
      api.replace(/\/$/, "") + "/create-checkout-session",
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          items: Object.entries(cart).map(([id, quantity]) => ({
            id,
            quantity
          })),
          successUrl: location.origin + location.pathname + "?payment=success",
          cancelUrl: location.origin + location.pathname + "?payment=cancelled"
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.url) {
      throw new Error(result.error || "Checkout could not start.");
    }

    window.location.href = result.url;
  } catch (error) {
    message.textContent = error.message;
    button.disabled = false;
    button.textContent = "Proceed to Checkout";
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contact-link").href =
  "mailto:" + HELIX_CONFIG.contactEmail;
document.getElementById("contact-link").textContent =
  HELIX_CONFIG.contactEmail;

const paymentStatus = new URLSearchParams(location.search).get("payment");

if (paymentStatus === "success") {
  alert("You have returned from checkout. Payment must be verified before fulfilling your order.");
} else if (paymentStatus === "cancelled") {
  alert("Checkout was cancelled. Your cart is still available.");
}

displayProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const container = document.getElementById("products");

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  container.innerHTML = filtered.map(product => `
    <div class="product">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          style="width:100%;height:180px;object-fit:contain;"
        >
      </div>

      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="price">${formatMoney(product.price)}</span>
          <button class="add-btn" onclick="addToCart('${product.id}')">
            Add +
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

saveCart();
renderCart();
