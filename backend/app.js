/* ══════════════════════════════════════════
   FeastRush — App Logic
   Pure vanilla JS · No dependencies
══════════════════════════════════════════ */

// ─────────────────────────────────────────
// 1. FOOD DATA
// Real Unsplash food images (no auth needed)
// ─────────────────────────────────────────
const FOODS = [
  // ── Indian ──
  {
    id: 1, name: "Butter Chicken", cuisine: "Indian",
    price: 280, rating: "4.7 ⭐",
    desc: "Tender chicken in a rich, creamy tomato-based sauce with aromatic spices.",
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80"
  },
  {
    id: 2, name: "Paneer Tikka", cuisine: "Indian",
    price: 220, rating: "4.5 ⭐",
    desc: "Marinated cottage cheese grilled to perfection with peppers and onions.",
    img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80"
  },
  {
    id: 3, name: "Masala Dosa", cuisine: "Indian",
    price: 120, rating: "4.8 ⭐",
    desc: "Crispy rice crepe stuffed with spiced potato filling, served with chutneys.",
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80"
  },
  {
    id: 4, name: "Biryani", cuisine: "Indian",
    price: 320, rating: "4.9 ⭐",
    desc: "Fragrant basmati rice slow-cooked with meat, saffron, and whole spices.",
    img: "https://media.istockphoto.com/id/1410130688/photo/mutton-biryani-served-in-a-golden-dish-isolated-on-dark-background-side-view-indian-food.jpg?s=612x612&w=0&k=20&c=ueFrghYZuKAty-rFVe5dtMtNIbn0jaUsSvCUwTVOmd8="
  },

  // ── Chinese ──
  {
    id: 5, name: "Kung Pao Chicken", cuisine: "Chinese",
    price: 260, rating: "4.6 ⭐",
    desc: "Spicy stir-fried chicken with peanuts, vegetables, and dried chillies.",
    img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80"
  },
  {
    id: 6, name: "Dim Sum Basket", cuisine: "Chinese",
    price: 200, rating: "4.4 ⭐",
    desc: "Steamed pork and shrimp dumplings served with soy dipping sauce.",
    img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80"
  },
  {
    id: 7, name: "Hakka Noodles", cuisine: "Chinese",
    price: 170, rating: "4.3 ⭐",
    desc: "Stir-fried noodles tossed with vegetables and a savory sauce.",
    img: "https://www.whiskaffair.com/wp-content/uploads/2020/10/Veg-Hakka-Noodles-2-3.jpg"
  },
  {
    id: 8, name: "Spring Rolls", cuisine: "Chinese",
    price: 130, rating: "4.5 ⭐",
    desc: "Crispy golden rolls stuffed with seasoned cabbage, carrots, and glass noodles.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz4Ji139n10z90LIx0g_IzCGtcB99QhHT2Ew&s"
  },

  // ── Italian ──
  {
    id: 9, name: "Margherita Pizza", cuisine: "Italian",
    price: 350, rating: "4.8 ⭐",
    desc: "Classic Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, and basil.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80"
  },
  {
    id: 10, name: "Spaghetti Carbonara", cuisine: "Italian",
    price: 300, rating: "4.7 ⭐",
    desc: "Al dente spaghetti with creamy egg sauce, guanciale, and Pecorino Romano.",
    img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80"
  },
  {
    id: 11, name: "Tiramisu", cuisine: "Italian",
    price: 180, rating: "4.9 ⭐",
    desc: "Espresso-soaked ladyfingers layered with mascarpone cream and dusted with cocoa.",
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80"
  },
  {
    id: 12, name: "Risotto ai Funghi", cuisine: "Italian",
    price: 320, rating: "4.6 ⭐",
    desc: "Creamy Arborio rice cooked with wild mushrooms, white wine, and Parmesan.",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80"
  },

  // ── Mexican ──
  {
    id: 13, name: "Beef Tacos", cuisine: "Mexican",
    price: 240, rating: "4.7 ⭐",
    desc: "Soft corn tortillas filled with seasoned beef, salsa, guac, and sour cream.",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80"
  },
  {
    id: 14, name: "Chicken Burrito", cuisine: "Mexican",
    price: 280, rating: "4.5 ⭐",
    desc: "Large flour tortilla wrapped with grilled chicken, rice, beans, and cheese.",
    img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80"
  },
  {
    id: 15, name: "Guacamole & Chips", cuisine: "Mexican",
    price: 150, rating: "4.6 ⭐",
    desc: "Fresh avocado dip with lime, cilantro, and jalapeño served with tortilla chips.",
    img: "https://taoofspice.com/wp-content/uploads/2022/02/Plate-of-tortilla-chips-with-a-bowl-of-guacamole-in-the-center-and-a-lime-and-bunch-of-cilantro-in-background..jpg"
  },

  // ── Japanese ──
  {
    id: 16, name: "Salmon Sushi Platter", cuisine: "Japanese",
    price: 420, rating: "4.9 ⭐",
    desc: "Assorted fresh salmon nigiri and maki rolls served with pickled ginger and wasabi.",
    img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80"
  },
  {
    id: 17, name: "Ramen Bowl", cuisine: "Japanese",
    price: 290, rating: "4.8 ⭐",
    desc: "Rich tonkotsu broth with chashu pork, soft-boiled egg, nori, and bamboo shoots.",
    img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80"
  },
  {
    id: 18, name: "Chicken Katsu", cuisine: "Japanese",
    price: 320, rating: "4.7 ⭐",
    desc: "Crispy panko-breaded chicken cutlet served with tonkatsu sauce and steamed rice.",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80"
  },
];

// ─────────────────────────────────────────
// 2. STATE — cart stored in memory (also persisted to localStorage)
// ─────────────────────────────────────────
let cart = loadCart(); // { id: { ...food, qty } }
let activeCategory = "all";
let searchQuery = "";

// ─────────────────────────────────────────
// 3. DOM REFERENCES
// ─────────────────────────────────────────
const foodGrid      = document.getElementById("foodGrid");
const cartBadge     = document.getElementById("cartBadge");
const cartItems     = document.getElementById("cartItems");
const cartEmpty     = document.getElementById("cartEmpty");
const cartFooter    = document.getElementById("cartFooter");
const subtotalEl    = document.getElementById("subtotal");
const deliveryEl    = document.getElementById("delivery");
const grandTotalEl  = document.getElementById("grandTotal");
const cartSidebar   = document.getElementById("cartSidebar");
const cartOverlay   = document.getElementById("cartOverlay");
const cartToggle    = document.getElementById("cartToggle");
const closeCart     = document.getElementById("closeCart");
const categoryTabs  = document.getElementById("categoryTabs");
const searchInput   = document.getElementById("searchInput");
const toast         = document.getElementById("toast");
const noResults     = document.getElementById("noResults");
const checkoutBtn   = document.getElementById("checkoutBtn");
const modalOverlay  = document.getElementById("modalOverlay");
const modalClose    = document.getElementById("modalClose");

// ─────────────────────────────────────────
// 4. RENDER FOOD GRID
// ─────────────────────────────────────────
function renderFoods() {
  // Filter by category + search query
  const filtered = FOODS.filter(f => {
    const matchesCat   = activeCategory === "all" || f.cuisine === activeCategory;
    const matchesSearch = f.name.toLowerCase().includes(searchQuery) ||
                          f.cuisine.toLowerCase().includes(searchQuery) ||
                          f.desc.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  foodGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.classList.remove("hidden");
    return;
  }
  noResults.classList.add("hidden");

  filtered.forEach((food, i) => {
    const inCart = !!cart[food.id];
    const card = document.createElement("div");
    card.className = "food-card";
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${food.img}" alt="${food.name}" loading="lazy" />
        <span class="card-badge">${food.cuisine}</span>
        <span class="card-rating">${food.rating}</span>
      </div>
      <div class="card-body">
        <p class="card-name">${food.name}</p>
        <p class="card-desc">${food.desc}</p>
        <div class="card-footer">
          <p class="card-price">₹${food.price} <small>/serving</small></p>
          <button class="add-btn ${inCart ? "in-cart" : ""}" data-id="${food.id}">
            ${inCart ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>`;
    foodGrid.appendChild(card);
  });
}

// ─────────────────────────────────────────
// 5. CART LOGIC
// ─────────────────────────────────────────
function addToCart(id) {
  const food = FOODS.find(f => f.id === id);
  if (!food) return;
  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = { ...food, qty: 1 };
  }
  saveCart();
  renderFoods();
  renderCart();
  updateBadge();
  showToast(`${food.name} added to cart 🛒`);
}

function removeFromCart(id) {
  delete cart[id];
  saveCart();
  renderFoods();
  renderCart();
  updateBadge();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  renderCart();
  updateBadge();
}

// Render cart sidebar contents
function renderCart() {
  const items = Object.values(cart);

  if (items.length === 0) {
    cartItems.classList.add("hidden");
    cartEmpty.classList.remove("hidden");
    cartFooter.classList.add("hidden");
    return;
  }

  cartItems.classList.remove("hidden");
  cartEmpty.classList.add("hidden");
  cartFooter.classList.remove("hidden");

  cartItems.innerHTML = items.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${item.price * item.qty}</p>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");

  // Totals
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 0 ? 40 : 0;
  subtotalEl.textContent   = `₹${subtotal}`;
  deliveryEl.textContent   = `₹${delivery}`;
  grandTotalEl.textContent = `₹${subtotal + delivery}`;
}

// Badge count
function updateBadge() {
  const count = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  cartBadge.textContent = count;
  // Trigger pop animation
  cartBadge.classList.remove("pop");
  void cartBadge.offsetWidth; // reflow
  cartBadge.classList.add("pop");
}

// ─────────────────────────────────────────
// 6. CART SIDEBAR TOGGLE
// ─────────────────────────────────────────
function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeCartFn() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartFn);
cartOverlay.addEventListener("click", closeCartFn);

// ─────────────────────────────────────────
// 7. CATEGORY TABS
// ─────────────────────────────────────────
categoryTabs.addEventListener("click", e => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  activeCategory = tab.dataset.cat;
  renderFoods();
});

// ─────────────────────────────────────────
// 8. SEARCH
// ─────────────────────────────────────────
searchInput.addEventListener("input", e => {
  searchQuery = e.target.value.toLowerCase().trim();
  renderFoods();
});

// ─────────────────────────────────────────
// 9. ADD TO CART CLICK (delegated)
// ─────────────────────────────────────────
foodGrid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

// ─────────────────────────────────────────
// 10. CHECKOUT → ORDER MODAL
// ─────────────────────────────────────────
checkoutBtn.addEventListener("click", () => {
  closeCartFn();
  modalOverlay.classList.remove("hidden");
});

modalClose.addEventListener("click", () => {
  modalOverlay.classList.add("hidden");
  // Clear cart after placing order
  cart = {};
  saveCart();
  renderFoods();
  renderCart();
  updateBadge();
});

// ─────────────────────────────────────────
// 11. TOAST NOTIFICATION
// ─────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ─────────────────────────────────────────
// 12. LOCALSTORAGE HELPERS
// ─────────────────────────────────────────
function saveCart() {
  try { localStorage.setItem("feastrush_cart", JSON.stringify(cart)); } catch {}
}
function loadCart() {
  try { return JSON.parse(localStorage.getItem("feastrush_cart")) || {}; } catch { return {}; }
}

// ─────────────────────────────────────────
// 13. INIT
// ─────────────────────────────────────────
renderFoods();
renderCart();
updateBadge();

// ─────────────────────────────────────────
// 14. REACT COMMUNITY PICKS
// Kept isolated from the existing vanilla JS UI.
// ─────────────────────────────────────────
(() => {
  const mount = document.getElementById("react-root");
  if (!mount || !window.React || !window.ReactDOM) return;

  const moods = [
    {
      id: "rainy-night",
      label: "Rainy night",
      heading: "The stuff people actually keep re-ordering.",
      copy: "Not a glossy promo wall, just a small list of meals that tend to disappear first when the weather turns or the day runs long.",
      note: "Hand-picked from a few regular orders. Nothing fancy, just the things that stay popular after the first try.",
      place: "Butter Chicken",
      price: "₹280",
      items: [
        { name: "Butter Chicken", meta: "Creamy, steady favorite", price: "₹280" },
        { name: "Ramen Bowl", meta: "Warm broth, soft noodles", price: "₹290" },
        { name: "Margherita Pizza", meta: "Simple and dependable", price: "₹350" }
      ]
    },
    {
      id: "quick-lunch",
      label: "Quick lunch",
      heading: "Fast lunch, no drama.",
      copy: "A few dishes that work when you want something solid without overthinking it. Easy to scan, easy to trust.",
      note: "People usually start here when they only have ten minutes to decide.",
      place: "Masala Dosa",
      price: "₹120",
      items: [
        { name: "Masala Dosa", meta: "Crispy, light, filling", price: "₹120" },
        { name: "Hakka Noodles", meta: "Quick and familiar", price: "₹170" },
        { name: "Chicken Burrito", meta: "Good for a desk lunch", price: "₹280" }
      ]
    },
    {
      id: "weekend",
      label: "Weekend treat",
      heading: "The slightly indulgent corner.",
      copy: "For when ordering feels like the plan, not the backup. A few richer picks that make the weekend feel less rushed.",
      note: "Best enjoyed when nobody is asking you what you want to eat next.",
      place: "Tiramisu",
      price: "₹180",
      items: [
        { name: "Salmon Sushi Platter", meta: "Fresh, clean finish", price: "₹420" },
        { name: "Tiramisu", meta: "Sweet, cool, and calm", price: "₹180" },
        { name: "Biryani", meta: "Big, proper dinner energy", price: "₹320" }
      ]
    }
  ];

  const { useState } = React;

  function CommunityPicks() {
    const [activeMood, setActiveMood] = useState(moods[0].id);
    const current = moods.find(item => item.id === activeMood) || moods[0];

    return React.createElement(
      "div",
      { className: "community-panel" },
      React.createElement(
        "div",
        { className: "community-copy" },
        React.createElement("span", { className: "community-kicker" }, "Community picks"),
        React.createElement("h2", { className: "community-title" }, [
          "A smaller corner of the site, ",
          React.createElement("span", { key: "span" }, "written like people talk.")
        ]),
        React.createElement("p", { className: "community-text" }, current.copy),
        React.createElement(
          "div",
          { className: "mood-row", role: "tablist", "aria-label": "Community picks moods" },
          moods.map(mood =>
            React.createElement(
              "button",
              {
                key: mood.id,
                type: "button",
                className: `mood-chip ${activeMood === mood.id ? "active" : ""}`,
                onClick: () => setActiveMood(mood.id)
              },
              mood.label
            )
          )
        ),
        React.createElement("div", { className: "community-note" }, current.note)
      ),
      React.createElement(
        "div",
        { className: "community-card" },
        React.createElement(
          "div",
          { className: "community-card-top" },
          React.createElement("div", null, [
            React.createElement("div", { key: "place", className: "community-place" }, current.place),
            React.createElement("div", { key: "subtle", className: "community-subtle" }, current.heading)
          ]),
          React.createElement("div", { className: "community-amount" }, current.price)
        ),
        React.createElement(
          "div",
          { className: "community-list" },
          current.items.map(item =>
            React.createElement(
              "div",
              { key: item.name, className: "community-item" },
              React.createElement("span", { className: "community-dot", "aria-hidden": "true" }),
              React.createElement("div", null, [
                React.createElement("strong", { key: "name" }, item.name),
                React.createElement("span", { key: "meta" }, item.meta)
              ]),
              React.createElement("div", { className: "community-price" }, item.price)
            )
          )
        )
      )
    );
  }

  const root = ReactDOM.createRoot(mount);
  root.render(React.createElement(CommunityPicks));
})();
