// Cart functions
export function addToCart(product, price) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(item => item.product === product && item.price === price);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, price, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${product} added to cart!`);
}

export function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

export function removeFromCart(index) {
  let cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

export function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartBadge = document.getElementById('cart-count');
  if (cartBadge) {
    cartBadge.textContent = count;
  }
}

export function clearCart() {
  localStorage.removeItem('cart');
  updateCartCount();
}

/** Human-readable price for cars stored as rupee integers (e.g. 1480000 → ₹14.8 Lakh). */
export function formatCarPriceRupee(value) {
  if (typeof value === "number" && !Number.isNaN(value)) {
    const lakh = value / 100000;
    const rounded = Math.round(lakh * 10) / 10;
    const txt = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, "");
    return "₹" + txt + " Lakh";
  }
  if (value == null) return "";
  return String(value);
}

if (typeof window !== "undefined") {
  window.addToCart = addToCart;
}

// Accessories data
let accessoryList = [
  { name: "Premium Seat Covers", price: "₹3,499", img: "images/accessories/seat-cover.jpg", category: "interior" },
  { name: "Premium Seat Covers", price: "₹3,599", img: "images/accessories/seat-cover1.jpg", category: "interior" },
  { name: "Premium Seat Covers", price: "₹3,999", img: "images/accessories/seat-cover2.jpg", category: "interior" },
  { name: "Premium Seat Covers", price: "₹2,999", img: "images/accessories/seat-cover3.jpg", category: "interior" },
  { name: "All-weather Floor Mats", price: "₹1,899", img: "images/accessories/floor-mat.jpg", category: "interior" },
  { name: "All-weather Floor Mats", price: "₹1,999", img: "images/accessories/floor-mat1.jpg", category: "interior" },
  { name: "All-weather Floor Mats", price: "₹2,199", img: "images/accessories/floor-mat2.jpg", category: "interior" },
  { name: "All-weather Floor Mats", price: "₹1,799", img: "images/accessories/floor-mat3.jpg", category: "interior" },
  { name: "Portable Tyre Inflator", price: "₹2,799", img: "images/accessories/tyre-inflator.jpg", category: "tools" },
  { name: "Portable Tyre Inflator", price: "₹2,599", img: "images/accessories/tyre-inflator1.jpg", category: "tools" },
  { name: "Portable Tyre Inflator", price: "₹2,999", img: "images/accessories/tyre-inflator2.jpg", category: "tools" },
  { name: "Portable Tyre Inflator", price: "₹2,299", img: "images/accessories/tyre-inflator3.jpg", category: "tools" }
];

// Search function
export function searchItems(query) {
  const lowerQuery = query.toLowerCase();
  const carResults = cars.filter(car => 
    car.name.toLowerCase().includes(lowerQuery) || 
    car.fuel.toLowerCase().includes(lowerQuery) ||
    car.meta.toLowerCase().includes(lowerQuery)
  );
  const accessoryResults = accessoryList.filter(acc => 
    acc.name.toLowerCase().includes(lowerQuery) || 
    acc.category.toLowerCase().includes(lowerQuery)
  );
  return { cars: carResults, accessories: accessoryResults };
}

// ==== Car data for details page ====
const cars = [
  {
    id: "1",
    name: "Hyundai Creta SX",
    price: "₹14.8 Lakh",
    price: 1480000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/creta.jpg"
  },
  {
    id: "2",
    name: "Hyundai Creta SX (Orange)",
    price: "₹15.8 Lakh",
    price: 1580000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/creta2.jpg"
  },
  {
    id: "3",
    name: "Hyundai Creta SX (Blue)",
    price: "₹14.2 Lakh",
    price: 1420000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/creta3.jpg"
  },
    {
    id: "4",
    name: "Hyundai Creta SX (Blue)",
    price: "₹14.3 Lakh",
    price: 1430000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/creta4.jpg"
  },
    {
    id: "5",
    name: "Maruti Swift VXI",
    price: "₹7.1 Lakh",
    price: 710000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/swift.jpg"
  },
  {
    id: "6",
    name: "Maruti Swift VXI",
    price: "₹7.2 Lakh",
    price: 720000,
    fuel: "Petrol", 
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/swift1.jpg"
  },
  {
    id: "7",
    name: "Maruti Swift VXI",
    price: "₹7.3 Lakh",
    price: 730000,
    fuel: "Petrol", 
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/swift2.jpg"
  },
  {
    id: "8",
    name: "Maruti Swift VXI",
    price: "₹6.9 Lakh",
    price: 690000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/swift3.jpg"
  },
  {
    id: "9",
    name: "Maruti Swift VXI",
    price: "₹6.8 Lakh",
    price: 680000,
    fuel: "Petrol",
    meta: "2022 · 12,000 km · Petrol · Automatic · Mumbai",
    img: "images/swift4.jpg"
  },
  {
    id: "10",
    name: "Tata Nexon EV",
    price: "₹7.5 Lakh",
    price: 750000,
    fuel: "Electric",
    meta: "2022 · 12,000 km · Electric · Automatic · Mumbai",
    img: "images/nexon-ev.jpg"
  },
  {
    id: "11",
    name: "Tata Nexon EV",
    price: "₹7.1 Lakh",
    price: 710000,
    fuel: "Electric",
    meta: "2022 · 12,000 km · Electric · Automatic · Mumbai",
    img: "images/nexon-ev1.jpg"
  },
  {
    id: "12",
    name: "Tata Nexon EV",
    price: "₹7.5 Lakh",
    price: 750000,
    fuel: "petrol",
    meta: "2022 · 12,000 km · petrol · Automatic · Mumbai",
    img: "images/nexon-ev2.jpg"
  },
  {
    id: "13",
    name: "Tata Nexon EV",
    price: "₹7.1 Lakh",
    price: 710000,
    fuel: "petrol",
    meta: "2022 · 12,000 km · petrol · Automatic · Mumbai",
    img: "images/nexon-ev3.jpg"
  },
  {
    id: "14",
    name: "Tata Nexon EV",
    price: "₹7.2 Lakh",
    price: 720000,
    fuel: "petrol",
    meta: "2022 · 12,000 km · petrol · Automatic · Mumbai",
    img: "images/nexon-ev4.jpg"
  },
  {
      id:"15", 
      name:"Kia Seltos HTK+ (Blue)",
      price:"₹6.5 Lakh", 
      price: 650000,
      fuel: "Petrol",
      meta:"2023·5,555km·Petrol·Automatic·Mumbai", 
      img:"images/seltos.jpg"
   },
   {
      id:"16", 
      name:"Kia Seltos HTK+ (Blue)",
      price:"₹6.1 Lakh", 
      price: 610000,
      fuel: "Petrol",
      meta:"2023·5,555km·Petrol·Automatic·Mumbai", 
      img:"images/seltos1.jpg"
   },
   {
      id:"17", 
      name:"Kia Seltos HTK+ (Blue)",
      price:"₹6.3 Lakh", 
      price: 630000,
      fuel: "Petrol",
      meta:"2023·5,555km·Petrol·Automatic·Mumbai", 
      img:"images/seltos2.jpg"
   },
   {
      id:"18", 
      name:"Kia Seltos HTK+ (Blue)",
      price:"₹6.8 Lakh", 
      price: 680000,
      fuel: "Petrol",
      meta:"2023·5,555km·Petrol·Automatic·Mumbai", 
      img:"images/seltos3.jpg"
   },
   {
      id:"19", 
      name:"Kia Seltos HTK+ (Blue)",
      price:"₹7.1 Lakh", 
      price: 710000,
      fuel: "Petrol",
      meta:"2023·5,555km·Petrol·Automatic·Mumbai", 
      img:"images/seltos4.jpg"
   },
];
// ==== Accessories data (for search) ====
 const accessories = [
  {
    id: "a1",
    name: "Premium Seat Covers",
    price: "₹3,499",
    img: "images/accessories/seat-cover.jpg",
    meta: "Leather finish · Set of 4"
  },
  {
    id: "a2",
    name: "Premium Seat Covers",
    price: "₹3,599",
    img: "images/accessories/seat-cover1.jpg",
    meta: "Leather finish · Set of 4"
  },
  {
    id: "a3",
    name: "Premium Seat Covers",
    price: "₹3,999",
    img: "images/accessories/seat-cover2.jpg",
    meta: "Leather finish · Set of 4"
  },
  {
    id: "a4",
    name: "Premium Seat Covers",
    price: "₹2,999",
    img: "images/accessories/seat-cover3.jpg",
    meta: "Leather finish · Set of 4"
  },
  {
    id: "a5",
    name: "All-weather Floor Mats",
    price: "₹1,899",
    img: "images/accessories/floor-mat.jpg",
    meta: "Universal · Waterproof"
  },
  {
    id: "a6",
    name: "All-weather Floor Mats",
    price: "₹1,999",
    img: "images/accessories/floor-mat1.jpg",
    meta: "Universal · Waterproof"
  },
  {
    id: "a7",
    name: "All-weather Floor Mats",
    price: "₹2,199",
    img: "images/accessories/floor-mat2.jpg",
    meta: "Universal · Waterproof"
  },
  {
    id: "a8",
    name: "All-weather Floor Mats",
    price: "₹1,799",
    img: "images/accessories/floor-mat3.jpg",
    meta: "Universal · Waterproof"
  },
  {
    id: "a9",
    name: "Portable Tyre Inflator",
    price: "₹2,799",
    img: "images/accessories/tyre-inflator.jpg",
    meta: "12V · Digital display"
  },
  {
    id: "a10",
    name: "Portable Tyre Inflator",
    price: "₹2,599",
    img: "images/accessories/tyre-inflator1.jpg",
    meta: "12V · Digital display"
  },
  {
    id: "a11",
    name: "Portable Tyre Inflator",
    price: "₹2,999",
    img: "images/accessories/tyre-inflator2.jpg",
    meta: "12V · Digital display"
  },
  {
    id: "a12",
    name: "Portable Tyre Inflator",
    price: "₹2,299",
    img: "images/accessories/tyre-inflator3.jpg",
    meta: "12V · Digital display"
  }

  
  // jitni cars chahiye utni objects add karte jao
];

// ==== Car-details page: load selected car ====
const detailEl = document.getElementById("car-detail");

if (detailEl) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");           // inventory se ?id=1,2,3...

  const car = cars.find(c => c.id === id);

  if (car) {
    detailEl.innerHTML = `
      <article class="car-card big">
        <img src="${car.img}" alt="${car.name}" class="detail-img">
        <h1>${car.name}</h1>
        <p class="price">${formatCarPriceRupee(car.price)}</p>
        <p class="meta">${car.meta}</p>
      </article>
    `;
  } else {
    detailEl.textContent = "Car not found";
  }
}
// ===== Car details page =====
const cards = document.querySelectorAll('.car-card');
const selectedCar = document.getElementById('selected-car');

if (cards.length && selectedCar) {
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img').outerHTML;
      const name = card.querySelector('.name').textContent;
      const price = card.querySelector('.price').textContent;
      const meta = card.querySelector('.meta').textContent;

      selectedCar.innerHTML = `
        <h2>${name}</h2>
        <div class="selected-inner">
          ${img}
          <p class="price">${price}</p>
          <p class="meta">${meta}</p>
        </div>
      `;

      selectedCar.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

const requestBtn = document.getElementById('requestBtn');

if (requestBtn) {
  requestBtn.addEventListener('click', function () {
    // Pehle selected-car se name & price lo
    const selectedCar = document.getElementById('selected-car');
    const nameEl = selectedCar.querySelector('h2');
    const priceEl = selectedCar.querySelector('.price');

    // Agar user ne koi car select nahi ki, to fallback first card le lo
    let productName, price;
    if (nameEl && priceEl) {
      productName = nameEl.textContent.trim();
      price = priceEl.textContent.trim();
    } else {
      const firstCard = document.querySelector('.car-card');
      productName = firstCard.querySelector('.name').textContent.trim();
      price = firstCard.querySelector('.price').textContent.trim();
    }

    const p = encodeURIComponent(productName);
    const pr = encodeURIComponent(price);

    // Car details -> Login (with product & price)
    window.location.href = `login.html?product=${p}&price=${pr}`;
  });
}
// cars, accessories arrays yahan upar

const globalSearchInput = document.getElementById("globalSearch");
const resultsGrid       = document.getElementById("resultsGrid");

function renderResults(items) {
  if (!resultsGrid) return;
  resultsGrid.innerHTML = "";
  if (!items.length) {
    resultsGrid.innerHTML = "<p style='color:white'>No results found.</p>";
    return;
  }
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "car-card";
    const isCar = item.type === "car";

    const priceText = isCar ? formatCarPriceRupee(item.price) : item.price || "";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="car-img" />
      <h3>${item.name}</h3>
      <p class="meta">${item.meta || ""}</p>
      <p class="price">${priceText}</p>
      ${
        isCar
          ? `<button class="btn btn-small"
               onclick="location.href='car-details.html?id=${item.id}'">
               View Details
             </button>`
          : `<button type="button" class="btn btn-small btn-full accessory-add-cart">
               Add to Cart
             </button>`
      }
    `;
    if (!isCar) {
      const btn = card.querySelector(".accessory-add-cart");
      btn.addEventListener("click", () => addToCart(item.name, item.price));
    }
    resultsGrid.appendChild(card);
  });
}

function runSearch(query) {
  const q = (query || "").toLowerCase().trim();
  const carsMapped = cars.map(c => ({ ...c, type: "car" }));
  const accMapped  = accessories.map(a => ({ ...a, type: "accessory" }));
  const allItems   = [...carsMapped, ...accMapped];

  const results = q
    ? allItems.filter(item => item.name.toLowerCase().includes(q))
    : allItems;

  renderResults(results);
}

// search.html uses its own performSearch(); skip to avoid double render and broken inline handlers
if (globalSearchInput && resultsGrid && !document.body.classList.contains("page-search")) {
  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get("q") || "";
  globalSearchInput.value = initialQ;
  runSearch(initialQ);

  globalSearchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") runSearch(globalSearchInput.value);
  });
}
const exchangeForm = document.getElementById("exchangeForm");
const yearInput = document.getElementById("modelYear");
const kmsInput  = document.getElementById("kmsDriven");

if (exchangeForm && yearInput && kmsInput) {
  exchangeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("SUBMIT CLICKED");   // yahan add karo
    alert("Exchange JS running");    // yahan add karo
    const currentYear = new Date().getFullYear();
    const year = Number(yearInput.value || 0);
    const kms  = Number(kmsInput.value || 0);

    const age = Math.max(currentYear - year, 0);
    let price = 1000000;

    for (let i = 0; i < age; i++) price *= 0.85;

    const blocks = Math.floor(kms / 10000);
    for (let i = 0; i < blocks; i++) price *= 0.98;

    price = Math.round(price / 1000) * 1000;

    const highlight = document.querySelector(".exchange-highlight strong");
    if (highlight && !Number.isNaN(price)) {
      highlight.innerHTML = `&#8377;${price.toLocaleString("en-IN")}+`;
    }
  });
}
function calculateExchange() {
  const yearInput = document.getElementById("modelYear");
  const kmsInput  = document.getElementById("kmsDriven");
  console.log("VALUES =>", yearInput?.value, kmsInput?.value);
  const currentYear = new Date().getFullYear();
  const year = Number(yearInput?.value || 0);
  const kms  = Number(kmsInput?.value  || 0);

  const age = Math.max(currentYear - year, 0);
  let price = 1000000; // 10 lakh base

  // age ke hisab se
  for (let i = 0; i < age; i++) {
    price *= 0.85;
  }

  // kms ke hisab se
  const blocks = Math.floor(kms / 10000);
  for (let i = 0; i < blocks; i++) {
    price *= 0.98;
  }

  // round to nearest 1000
  price = Math.round(price / 1000) * 1000;

  const highlight = document.querySelector(".exchange-highlight strong");
  console.log("EXCHANGE =>", highlight, price);

  if (highlight && !Number.isNaN(price)) {
    highlight.innerHTML = `&#8377;${price.toLocaleString("en-IN")}+`;
  }
}

if (typeof document !== "undefined" && document.getElementById("cart-count")) {
  updateCartCount();
}
