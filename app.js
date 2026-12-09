
"use strict";

// ==========================================
// GOLDEN STORE - MAIN JAVASCRIPT
// ==========================================

const $ = id => document.getElementById(id);

// Har bir kategoriya uchun alohida rasmlar
const imageCollections = {
  rings: [
    "photo-1605100804763-247f67b3557e",
    "photo-1603561596112-0a132b757442",
    "photo-1599643478518-a784e5dc4c8f",
    "photo-1605100804763-247f67b3557e"
  ],
  earrings: [
    "photo-1535632066927-ab7c9ab60908",
    "photo-1617038220319-276d3cfab638",
    "photo-1630019852942-f89202989a59",
    "photo-1535632066927-ab7c9ab60908"
  ],
  necklaces: [
    "photo-1599643478518-a784e5dc4c8f",
    "photo-1611652022419-a9419f74343d",
    "photo-1617038220319-276d3cfab638",
    "photo-1599643478518-a784e5dc4c8f"
  ],
  bracelets: [
    "photo-1611591437281-460bfbe1220a",
    "photo-1611652022419-a9419f74343d",
    "photo-1617038220319-276d3cfab638",
    "photo-1611591437281-460bfbe1220a"
  ],
  sets: [
    "photo-1617038220319-276d3cfab638",
    "photo-1611652022419-a9419f74343d",
    "photo-1599643478518-a784e5dc4c8f",
    "photo-1535632066927-ab7c9ab60908"
  ]
};

function jewelryImage(category, index) {
  const images = imageCollections[category];
  const photo = images[index % images.length];
  return `https://images.unsplash.com/${photo}?w=700&q=85`;
}

// ==========================================
// MAHSULOTLAR
// ==========================================

const rawProducts = [
  // UZUKLAR
  ["Royal Gold Ring", "rings", 1850000, "Oltin uslubidagi nafis uzuk", "Ayollar"],
  ["Diamond Classic", "rings", 3200000, "Olmos uslubidagi klassik uzuk", "Ayollar"],
  ["Golden Love", "rings", 2100000, "Nozik va zamonaviy uzuk", "Ayollar"],
  ["Royal Men's Ring", "rings", 2750000, "Erkaklar uchun zamonaviy uzuk", "Erkaklar"],
  ["Luxury Wedding Ring", "rings", 2900000, "Nikoh uchun nafis uzuk", "Uniseks"],
  ["Elegant Gold Ring", "rings", 1650000, "Minimalistik oltin rangli uzuk", "Ayollar"],

  // ZIRAKLAR
  ["Golden Pearl", "earrings", 1450000, "Marvarid uslubidagi chiroyli zirak", "Ayollar"],
  ["Diamond Earrings", "earrings", 2300000, "Yorqin va nafis zirak", "Ayollar"],
  ["Royal Earrings", "earrings", 1750000, "Premium klassik zirak", "Ayollar"],
  ["Golden Drop", "earrings", 1250000, "Nozik osma zirak", "Ayollar"],
  ["Luxury Hoops", "earrings", 1950000, "Zamonaviy halqa zirak", "Ayollar"],
  ["Elegant Pearl", "earrings", 1550000, "Nafis marvaridli zirak", "Ayollar"],

  // ZANJIRLAR
  ["Gold Chain Classic", "necklaces", 2850000, "Klassik oltin rangli zanjir", "Uniseks"],
  ["Royal Necklace", "necklaces", 3400000, "Hashamatli marjon", "Ayollar"],
  ["Golden Heart", "necklaces", 2250000, "Yurak shaklidagi kulon", "Ayollar"],
  ["Men's Gold Chain", "necklaces", 3100000, "Erkaklar uchun zanjir", "Erkaklar"],
  ["Diamond Necklace", "necklaces", 4200000, "Toshli premium marjon", "Ayollar"],
  ["Minimal Chain", "necklaces", 1800000, "Oddiy va nafis zanjir", "Uniseks"],

  // BILAGUZUKLAR
  ["Gold Bracelet", "bracelets", 1950000, "Klassik oltin bilaguzuk", "Ayollar"],
  ["Royal Bracelet", "bracelets", 2750000, "Premium dizayndagi bilaguzuk", "Erkaklar"],
  ["Diamond Bracelet", "bracelets", 3500000, "Toshli nafis bilaguzuk", "Ayollar"],
  ["Luxury Chain Bracelet", "bracelets", 2200000, "Zanjir shaklidagi bilaguzuk", "Uniseks"],
  ["Elegant Bracelet", "bracelets", 1650000, "Nozik dizayndagi bilaguzuk", "Ayollar"],
  ["Men's Bracelet", "bracelets", 2400000, "Erkaklar uchun zamonaviy model", "Erkaklar"],

  // TO'PLAMLAR
  ["Golden Royal Set", "sets", 6500000, "Uzuk, zirak va marjondan iborat to'plam", "Ayollar"],
  ["Diamond Collection", "sets", 8500000, "Premium dizayndagi zargarlik to'plami", "Ayollar"],
  ["Luxury Wedding Set", "sets", 7200000, "Maxsus kunlar uchun to'plam", "Ayollar"],
  ["Royal Couple Set", "sets", 5900000, "Juftlik uchun zargarlik to'plami", "Uniseks"],
  ["Golden Elegance Set", "sets", 7800000, "Nafis zargarlik kolleksiyasi", "Ayollar"],
  ["Premium Gold Set", "sets", 9200000, "Hashamatli zargarlik to'plami", "Uniseks"]
];

const categoryNames = {
  rings: "Uzuklar",
  earrings: "Ziraklar",
  necklaces: "Zanjirlar",
  bracelets: "Bilaguzuklar",
  sets: "To'plamlar"
};

const products = rawProducts.map((item, index) => {
  const category = item[1];

  const categoryIndex = rawProducts
    .slice(0, index)
    .filter(p => p[1] === category).length;

  return {
    id: index + 1,
    name: item[0],
    category,
    price: item[2],
    description: item[3],
    audience: item[4],
    image: jewelryImage(category, categoryIndex),
    material: "Oltin rangli zargarlik dizayni"
  };
});

// ==========================================
// LOCAL STORAGE
// ==========================================

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let cart = readStorage("golden_cart", []);
let favorites = readStorage("golden_favorites", []);

let activeCategory = "all";
let searchQuery = "";
let showFavoritesOnly = false;

function saveData() {
  localStorage.setItem("golden_cart", JSON.stringify(cart));
  localStorage.setItem("golden_favorites", JSON.stringify(favorites));
}

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

// ==========================================
// TOAST
// ==========================================

let toastTimer;

function toast(message) {
  const element = $("toast");

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    element.classList.remove("show");
  }, 2500);
}

// ==========================================
// FILTER AND SEARCH
// ==========================================

function getFilteredProducts() {
  let result = products.filter(product => {
    const categoryMatch =
      activeCategory === "all" ||
      product.category === activeCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase());

    const favoriteMatch =
      !showFavoritesOnly || favorites.includes(product.id);

    return categoryMatch && searchMatch && favoriteMatch;
  });

  const sort = $("sortSelect").value;

  if (sort === "low") {
    result.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    result.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}

// ==========================================
// RENDER PRODUCTS
// ==========================================

function renderProducts() {
  const grid = $("productGrid");
  const result = getFilteredProducts();

  $("resultCount").textContent =
    result.length + " ta mahsulot topildi";

  $("emptyState").hidden = result.length !== 0;

  grid.innerHTML = result.map(product => `
    <article class="product-card">

      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/500x500/f0ece5/9b8054?text=GOLDEN+STORE'"
        >

        <span class="product-tag">
          ${categoryNames[product.category]}
        </span>

        <button
          class="fav-btn ${favorites.includes(product.id) ? "active" : ""}"
          data-fav="${product.id}"
          aria-label="Sevimlilarga qo'shish"
        >${favorites.includes(product.id) ? "♥" : "♡"}</button>
      </div>

      <div class="product-info">
        <span class="product-category">
          ${categoryNames[product.category]} · ${product.audience}
        </span>

        <h3>${product.name}</h3>

        <p>${product.material}</p>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>

          <button class="add-btn" data-add="${product.id}">
            + Savatga
          </button>
        </div>

        <button class="details-btn" data-details="${product.id}">
          Batafsil ma'lumot →
        </button>
      </div>

    </article>
  `).join("");
}

// ==========================================
// SEARCH
// ==========================================

$("searchInput").addEventListener("input", event => {
  searchQuery = event.target.value.trim();
  renderProducts();
});

$("searchBtn").addEventListener("click", () => {
  searchQuery = $("searchInput").value.trim();
  renderProducts();
});

$("sortSelect").addEventListener("change", renderProducts);

// ==========================================
// FILTER
// ==========================================

function setCategory(category) {
  showFavoritesOnly = false;
  activeCategory = category;

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  renderProducts();

  $("products").scrollIntoView({ behavior: "smooth" });
}

$("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");

  if (!button) return;

  setCategory(button.dataset.category);
});

// Kategoriya kartalari
document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

// ==========================================
// FAVORITES
// ==========================================

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    toast("Sevimlilardan olib tashlandi");
  } else {
    favorites.push(id);
    toast("Sevimlilarga qo'shildi ♥");
  }

  saveData();
  renderProducts();
}

$("favoritesBtn").addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;

  activeCategory = "all";

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === "all"
    );
  });

  if (showFavoritesOnly) {
    toast("Sevimli mahsulotlaringiz");
  } else {
    toast("Barcha mahsulotlar");
  }

  renderProducts();
  $("products").scrollIntoView({ behavior: "smooth" });
});

// ==========================================
// CART
// ==========================================

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveData();
  renderCart();

  toast(product.name + " savatga qo'shildi!");
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveData();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveData();
  renderCart();

  toast("Mahsulot savatdan o'chirildi");
}

function getTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);

    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const container = $("cartItems");

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  $("cartCount").textContent = count;
  $("cartTotal").textContent = formatPrice(getTotal());

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <h3>💎</h3>
        <p>Savatingiz hozircha bo'sh.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div class="cart-item-info">
          <h4>${product.name}</h4>

          <strong>
            ${formatPrice(product.price * item.quantity)}
          </strong>

          <div class="quantity">
            <button data-minus="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}">+</button>
          </div>

          <button class="remove-btn" data-remove="${product.id}">
            O'chirish
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// PRODUCT EVENTS
// ==========================================

$("productGrid").addEventListener("click", event => {
  const fav = event.target.closest("[data-fav]");
  const add = event.target.closest("[data-add]");
  const details = event.target.closest("[data-details]");

  if (fav) toggleFavorite(Number(fav.dataset.fav));

  if (add) addToCart(Number(add.dataset.add));

  if (details) showProduct(Number(details.dataset.details));
});

// ==========================================
// CART EVENTS
// ==========================================

$("cartItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) changeQuantity(Number(plus.dataset.plus), 1);

  if (minus) changeQuantity(Number(minus.dataset.minus), -1);

  if (remove) removeFromCart(Number(remove.dataset.remove));
});

// ==========================================
// CART DRAWER
// ==========================================

function openCart() {
  $("cartDrawer").classList.add("show");
  $("cartOverlay").classList.add("show");
}

function closeCart() {
  $("cartDrawer").classList.remove("show");
  $("cartOverlay").classList.remove("show");
}

$("cartBtn").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);

// ==========================================
// PRODUCT DETAILS
// ==========================================

function showProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  $("productDetails").innerHTML = `
    <div class="modal-product">
      <img src="${product.image}" alt="${product.name}">

      <div>
        <span class="product-category">
          ${categoryNames[product.category]}
        </span>

        <h2>${product.name}</h2>

        <p>${product.description}</p>

        <p>Kimlar uchun: ${product.audience}</p>

        <p>Material: ${product.material}</p>

        <span class="price">${formatPrice(product.price)}</span>

        <button class="gold-btn" id="modalAddBtn">
          Savatga qo'shish
        </button>
      </div>
    </div>
  `;

  $("productModal").classList.add("show");

  $("modalAddBtn").addEventListener("click", () => {
    addToCart(id);
    $("productModal").classList.remove("show");
  });
}

$("closeProduct").addEventListener("click", () => {
  $("productModal").classList.remove("show");
});

$("productModal").addEventListener("click", event => {
  if (event.target === $("productModal")) {
    $("productModal").classList.remove("show");
  }
});

// ==========================================
// CHECKOUT
// ==========================================

$("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    toast("Avval savatga mahsulot qo'shing!");
    return;
  }

  $("orderTotal").textContent =
    "Buyurtma summasi: " + formatPrice(getTotal());

  $("orderModal").classList.add("show");
});

$("closeOrder").addEventListener("click", () => {
  $("orderModal").classList.remove("show");
});

$("orderModal").addEventListener("click", event => {
  if (event.target === $("orderModal")) {
    $("orderModal").classList.remove("show");
  }
});

$("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const address = $("customerAddress").value.trim();

  if (!name || !phone || !address || cart.length === 0) {
    toast("Barcha ma'lumotlarni to'ldiring!");
    return;
  }

  const order = {
    customer: name,
    phone,
    address,
    products: cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return {
        name: product.name,
        category: categoryNames[product.category],
        quantity: item.quantity,
        price: product.price
      };
    }),
    total: getTotal(),
    date: new Date().toISOString()
  };

  const orders = readStorage("golden_orders", []);
  orders.push(order);

  localStorage.setItem("golden_orders", JSON.stringify(orders));

  cart = [];

  saveData();
  renderCart();

  $("orderForm").reset();
  $("orderModal").classList.remove("show");
  closeCart();

  toast("Buyurtmangiz saqlandi. Rahmat!");
});

// ==========================================
// DARK / LIGHT MODE
// ==========================================

if (localStorage.getItem("golden_theme") === "dark") {
  document.body.classList.add("dark");
}

function updateThemeButton() {
  $("themeBtn").textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
}

updateThemeButton();

$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  localStorage.setItem("golden_theme", theme);

  updateThemeButton();
});

// ==========================================
// MOBILE MENU
// ==========================================

$("menuBtn").addEventListener("click", () => {
  $("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    $("navMenu").classList.remove("open");
  });
});

// ==========================================
// NEWSLETTER
// ==========================================

$("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("emailInput").value.trim();

  if (!email) return;

  toast("Obuna bo'lganingiz uchun rahmat!");

  $("newsletterForm").reset();
});

// ==========================================
// KEYBOARD
// ==========================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();

    $("productModal").classList.remove("show");
    $("orderModal").classList.remove("show");
  }
});

// ==========================================
// START
// ==========================================

renderProducts();
renderCart();

console.log("GOLDEN STORE ishga tushdi!");
