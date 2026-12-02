// =========================================================================
// 1. MOCK DATA (South African Hardware, Tools & School Stationery)
// =========================================================================
const CATEGORIES = [
  { name: "Power Tools", icon: "drill" },
  { name: "Hand Tools", icon: "wrench" },
  { name: "Writing & Pencils", icon: "pencil" },
  { name: "Notebooks & Paper", icon: "book-open" },
  { name: "Paint & Supplies", icon: "paint-roller" },
  { name: "Art & Craft", icon: "palette" },
  { name: "Safety Gear", icon: "hard-hat" },
  { name: "School Packs", icon: "backpack" }
];

const SAMPLE_IMAGES = {
  drill: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=500&q=80",
  pencils: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=500&q=80",
  toolkit: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=500&q=80"
};

let products = [
  {
    id: 1,
    title: "Cordless 18V Hammer Drill Driver + 2 Batteries",
    category: "Power Tools",
    price: 1899.00,
    oldPrice: 2399.00,
    stock: 14,
    rating: 4.9,
    sold: 84,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=500&q=80",
    description: "Heavy-duty 18V lithium-ion cordless drill suitable for brick, wood, and steel. Includes fast charger and carry case."
  },
  {
    id: 2,
    title: "Staedtler Tradition HB Pencils - Box of 12 + Eraser",
    category: "Writing & Pencils",
    price: 79.00,
    oldPrice: 99.00,
    stock: 45,
    rating: 4.9,
    sold: 312,
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=500&q=80",
    description: "Break-resistant HB graphite pencils ideal for South African primary & high school learners. Includes dust-free eraser."
  },
  {
    id: 3,
    title: "24-Piece Chrome Vanadium Spanner & Socket Set",
    category: "Hand Tools",
    price: 649.00,
    oldPrice: 799.00,
    stock: 9,
    rating: 4.7,
    sold: 53,
    image: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=500&q=80",
    description: "Drop-forged steel metric spanners (6mm–22mm) and ratchet sockets in a rugged workshop roll-up pouch."
  },
  {
    id: 4,
    title: "A4 192-Page Hardcover Feint & Margin Exercise Books (5-Pack)",
    category: "Notebooks & Paper",
    price: 115.00,
    oldPrice: null,
    stock: 60,
    rating: 4.8,
    sold: 210,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=500&q=80",
    description: "Durable hardcover school exercise books with 70gsm smooth white paper. Approved for CAPS school lists."
  },
  {
    id: 5,
    title: "24-Colour Wooden Colouring Pencils & Sharpener Tin",
    category: "Art & Craft",
    price: 129.00,
    oldPrice: 159.00,
    stock: 28,
    rating: 4.8,
    sold: 145,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=80",
    description: "Vibrant, smooth-blend pigments in a sturdy metal storage tin. Non-toxic and safe for kids."
  },
  {
    id: 6,
    title: "5m Heavy-Duty Rubberised Measuring Tape (Metric)",
    category: "Hand Tools",
    price: 89.00,
    oldPrice: 119.00,
    stock: 3,
    rating: 4.6,
    sold: 98,
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=500&q=80",
    description: "Shock-absorbing rubber casing with magnetic hook and clear millimetre/centimetre markings."
  },
  {
    id: 7,
    title: "Complete Grade 4–7 Back-to-School Stationery Value Pack",
    category: "School Packs",
    price: 349.00,
    oldPrice: 449.00,
    stock: 19,
    rating: 4.9,
    sold: 176,
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=500&q=80",
    description: "All-in-one bundle: 4x blue pens, 4x HB pencils, 30cm shatterproof ruler, 2x glue sticks, scissors, sharpener & geometry set."
  },
  {
    id: 8,
    title: "3-Piece Microfibre Paint Roller & Tray Set (225mm)",
    category: "Paint & Supplies",
    price: 165.00,
    oldPrice: null,
    stock: 12,
    rating: 4.7,
    sold: 41,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=500&q=80",
    description: "Splatter-free finish for interior and exterior walls. Includes heavy-duty tray and 50mm cutting-in brush."
  }
];

let cart = [];
let selectedCategory = "All";
let currentSort = "popular";

// =========================================================================
// 2. INITIALIZATION
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  renderOwnerDashboard();
  lucide.createIcons();
});

// =========================================================================
// 3. STOREFRONT RENDERING & FILTERING
// =========================================================================
function formatZAR(amount) {
  return "R " + Number(amount).toLocaleString("en-ZA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(cat => {
    const isActive = selectedCategory === cat.name;
    return `
      <button onclick="filterByCategory('${cat.name}')" class="flex flex-col items-center gap-1.5 group">
        <div class="w-11 h-11 rounded-2xl flex items-center justify-center transition ${
          isActive ? "bg-brandOrange text-white shadow-md" : "bg-slate-100 text-brandNavy group-hover:bg-orange-50 group-hover:text-brandOrange"
        }">
          <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
        </div>
        <span class="text-[10px] font-medium text-center leading-tight ${
          isActive ? "text-brandOrange font-bold" : "text-slate-600"
        }">${cat.name}</span>
      </button>
    `;
  }).join("");
  lucide.createIcons();
}

function filterByCategory(category) {
  selectedCategory = category;
  document.getElementById("productSectionTitle").innerHTML =
    category === "All"
      ? `<i data-lucide="thumbs-up" class="w-4 h-4 text-brandOrange"></i> Recommended for You`
      : `<i data-lucide="tag" class="w-4 h-4 text-brandOrange"></i> ${category}`;
  renderCategories();
  renderProducts();
}

function handleSearch() {
  renderProducts();
}

function toggleSortMenu() {
  document.getElementById("sortMenu").classList.toggle("hidden");
}

function setSort(sortType) {
  currentSort = sortType;
  document.querySelectorAll(".sort-pill").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  renderProducts();
}

function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");

  let filtered = products.filter(p => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesQuery =
      p.title.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  // Apply sorting
  if (currentSort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (currentSort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (currentSort === "deals") filtered = filtered.filter(p => p.oldPrice && p.oldPrice > p.price);

  document.getElementById("productCount").textContent = `${filtered.length} items`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered.map(p => {
    const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : null;
    return `
      <div class="bg-white rounded-2xl p-2.5 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition">
        <div onclick="openProductModal(${p.id})" class="cursor-pointer">
          <div class="relative bg-slate-100 rounded-xl h-32 mb-2 overflow-hidden flex items-center justify-center">
            ${discount ? `<span class="absolute top-2 left-2 bg-brandNavy text-white text-[10px] font-bold px-2 py-0.5 rounded-md">-${discount}%</span>` : ""}
            <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover" />
          </div>
          <p class="text-[10px] text-slate-400 font-medium">${p.category}</p>
          <h4 class="text-xs font-semibold text-slate-800 line-clamp-2 leading-snug mt-0.5 h-8">${p.title}</h4>
          
          <div class="mt-1.5">
            <p class="text-sm font-extrabold text-brandNavy">${formatZAR(p.price)}</p>
            ${p.oldPrice ? `<p class="text-[10px] text-slate-400 line-through">${formatZAR(p.oldPrice)}</p>` : `<p class="text-[10px] text-transparent">.</p>`}
          </div>

          <div class="flex items-center gap-1 text-[10px] text-slate-500 mt-1">
            <i data-lucide="star" class="w-3 h-3 text-amber-400 fill-amber-400"></i>
            <span class="font-semibold text-slate-700">${p.rating}</span>
            <span>• ${p.sold} Sold</span>
          </div>
        </div>

        <button onclick="addToCart(${p.id})" class="mt-2.5 w-full bg-orange-50 hover:bg-brandOrange text-brandOrange hover:text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add to Cart
        </button>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

// =========================================================================
// 4. PRODUCT DETAIL MODAL
// =========================================================================
function openProductModal(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;

  document.getElementById("modalCategoryBadge").textContent = p.category;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalRating").textContent = p.rating;
  document.getElementById("modalStock").textContent = p.stock > 0 ? `In Stock (${p.stock} available)` : "Out of Stock";
  document.getElementById("modalPrice").textContent = formatZAR(p.price);
  document.getElementById("modalOldPrice").textContent = p.oldPrice ? formatZAR(p.oldPrice) : "";
  document.getElementById("modalDescription").textContent = p.description;

  document.getElementById("modalAddBtn").onclick = () => {
    addToCart(p.id);
    closeProductModal();
  };
  document.getElementById("modalBuyNowBtn").onclick = () => {
    addToCart(p.id);
    closeProductModal();
    switchTab("cart");
  };

  document.getElementById("productDetailModal").classList.remove("hidden");
  lucide.createIcons();
}

function closeProductModal() {
  document.getElementById("productDetailModal").classList.add("hidden");
}

// =========================================================================
// 5. SHOPPING CART LOGIC
// =========================================================================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartBadge();
  showToast(`Added "${product.title.slice(0, 22)}..." to cart`);
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  updateCartBadge();
  renderCart();
}

function clearCart() {
  cart = [];
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (totalQty > 0) {
    badge.textContent = totalQty;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const summaryBox = document.getElementById("cartSummaryBox");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl p-8 text-center border border-slate-100">
        <i data-lucide="shopping-bag" class="w-12 h-12 text-slate-300 mx-auto mb-2"></i>
        <p class="font-bold text-sm text-slate-700">Your cart is empty</p>
        <p class="text-xs text-slate-400 mt-1">Browse tools & school stationery to get started.</p>
        <button onclick="switchTab('home')" class="mt-4 bg-brandOrange text-white text-xs font-bold px-4 py-2 rounded-xl">Start Shopping</button>
      </div>
    `;
    summaryBox.classList.add("hidden");
    lucide.createIcons();
    return;
  }

  summaryBox.classList.remove("hidden");
  container.innerHTML = cart.map(item => `
    <div class="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3">
      <img src="${item.image}" class="w-16 h-16 rounded-xl object-cover bg-slate-100" />
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-slate-800 truncate">${item.title}</h4>
        <p class="text-xs font-extrabold text-brandOrange mt-0.5">${formatZAR(item.price)}</p>
        <div class="flex items-center gap-2 mt-2">
          <button onclick="updateCartQty(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-slate-100 font-bold text-xs">-</button>
          <span class="text-xs font-bold">${item.qty}</span>
          <button onclick="updateCartQty(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-slate-100 font-bold text-xs">+</button>
        </div>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= 500 ? 0 : 65; // Free SA delivery over R500 like Takealot!
  document.getElementById("cartSubtotal").textContent = formatZAR(subtotal);
  document.getElementById("cartDelivery").textContent = delivery === 0 ? "FREE" : formatZAR(delivery);
  document.getElementById("cartTotal").textContent = formatZAR(subtotal + delivery);
  lucide.createIcons();
}

function checkoutDemo() {
  showToast("Demo Checkout: Ready to connect Payfast / Yoco!");
}

// =========================================================================
// 6. STORE OWNER CRUD (ADD, EDIT, DELETE PRODUCTS)
// =========================================================================
function renderOwnerDashboard() {
  document.getElementById("statTotalProducts").textContent = products.length;
  document.getElementById("statLowStock").textContent = products.filter(p => p.stock <= 5).length;

  const list = document.getElementById("ownerProductList");
  list.innerHTML = products.map(p => `
    <div class="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-sm">
      <div class="flex items-center gap-3 min-w-0">
        <img src="${p.image}" class="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0" />
        <div class="min-w-0">
          <span class="text-[10px] font-semibold text-brandOrange">${p.category}</span>
          <h4 class="text-xs font-bold text-slate-800 truncate">${p.title}</h4>
          <div class="flex items-center gap-2 mt-0.5">
            <span class="text-xs font-extrabold text-brandNavy">${formatZAR(p.price)}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded ${p.stock <= 5 ? "bg-red-100 text-red-600 font-bold" : "bg-slate-100 text-slate-500"}">
              Stock: ${p.stock}
            </span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-1.5 flex-shrink-0">
        <button onclick="openProductForm(${p.id})" class="p-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 rounded-xl transition" title="Edit">
          <i data-lucide="pencil" class="w-4 h-4"></i>
        </button>
        <button onclick="deleteProduct(${p.id})" class="p-2 bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 rounded-xl transition" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `).join("");

  lucide.createIcons();
}

function openProductForm(productId = null) {
  const form = document.getElementById("productForm");
  form.reset();

  if (productId) {
    const p = products.find(item => item.id === productId);
    document.getElementById("formModalTitle").textContent = "Edit Product";
    document.getElementById("editProductId").value = p.id;
    document.getElementById("prodTitle").value = p.title;
    document.getElementById("prodCategory").value = p.category;
    document.getElementById("prodStock").value = p.stock;
    document.getElementById("prodPrice").value = p.price;
    document.getElementById("prodOldPrice").value = p.oldPrice || "";
    document.getElementById("prodImage").value = p.image;
    document.getElementById("prodDesc").value = p.description;
  } else {
    document.getElementById("formModalTitle").textContent = "Add New Product";
    document.getElementById("editProductId").value = "";
    document.getElementById("prodImage").value = SAMPLE_IMAGES.pencils;
  }

  document.getElementById("ownerFormModal").classList.remove("hidden");
}

function closeProductForm() {
  document.getElementById("ownerFormModal").classList.add("hidden");
}

function setSampleImage(type) {
  document.getElementById("prodImage").value = SAMPLE_IMAGES[type];
}

function saveProduct(event) {
  event.preventDefault();
  const editId = document.getElementById("editProductId").value;

  const productData = {
    title: document.getElementById("prodTitle").value.trim(),
    category: document.getElementById("prodCategory").value,
    stock: parseInt(document.getElementById("prodStock").value, 10),
    price: parseFloat(document.getElementById("prodPrice").value),
    oldPrice: document.getElementById("prodOldPrice").value ? parseFloat(document.getElementById("prodOldPrice").value) : null,
    image: document.getElementById("prodImage").value.trim() || SAMPLE_IMAGES.toolkit,
    description: document.getElementById("prodDesc").value.trim() || "Quality hardware and school supply product."
  };

  if (editId) {
    const index = products.findIndex(p => p.id === Number(editId));
    products[index] = { ...products[index], ...productData };
    showToast("Product updated!");
  } else {
    const newProduct = {
      id: Date.now(),
      rating: 5.0,
      sold: 0,
      ...productData
    };
    products.unshift(newProduct);
    showToast("New product added to store!");
  }

  closeProductForm();
  renderProducts();
  renderOwnerDashboard();
}

function deleteProduct(id) {
  if (!confirm("Remove this product from the store?")) return;
  products = products.filter(p => p.id !== id);
  renderProducts();
  renderOwnerDashboard();
  showToast("Product deleted");
}

// =========================================================================
// 7. NAVIGATION & TOAST HELPERS
// =========================================================================
function switchTab(tab) {
  ["home", "cart", "owner"].forEach(view => {
    document.getElementById(`view-${view}`).classList.add("hidden");
  });
  document.getElementById(`view-${tab}`).classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("text-brandOrange");
    btn.classList.add("text-slate-400");
  });
  const activeNav = document.getElementById(`nav-${tab}`);
  if (activeNav) {
    activeNav.classList.remove("text-slate-400");
    activeNav.classList.add("text-brandOrange");
  }

  const badge = document.getElementById("headerModeBadge");
  if (tab === "owner") {
    badge.textContent = "Owner Admin Mode";
    badge.className = "text-[11px] font-semibold px-2.5 py-1 rounded-full bg-orange-100 text-brandOrange";
    renderOwnerDashboard();
  } else {
    badge.textContent = "Storefront View";
    badge.className = "text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700";
  }

  if (tab === "cart") renderCart();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function focusSearch() {
  switchTab("home");
  setTimeout(() => document.getElementById("searchInput").focus(), 100);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2200);
}