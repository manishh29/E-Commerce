// Default Store Products
const defaultProducts = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones ANC",
        category: "Electronics",
        price: 1299,
        mrp: 2999,
        rating: "4.4",
        ratingCount: 1284,
        img: "headphone.jpg.jpg",
        seller: "SoundPulse Retail",
        warranty: "1 Year Brand Warranty",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery in 2-3 Days | Cash on Delivery Available",
        variants: ["Matte Black", "Midnight Blue", "Silver"],
        highlights: [
            "Active Noise Cancellation & Deep Bass Drivers",
            "Up to 45 Hours Playback with Fast Charging",
            "Bluetooth 5.3 + 3.5mm Wired Support",
            "Soft Cushioned Earcups for Long Comfort"
        ],
        lovedTags: ["Sound Quality", "Battery Backup", "Comfortable Fit", "Value for Money"],
        reviews: [
            { user: "Aarav Sharma", rating: "5 ★", mood: "Very Nice", title: "Superb bass & battery", comment: "Great sound quality and noise cancellation for the price.", date: "12 Nov 2026" },
            { user: "Neha Verma", rating: "4 ★", mood: "Nice", title: "Good for daily calls", comment: "Lightweight build and comfortable on the ears.", date: "03 Nov 2026" }
        ]
    },
    {
        id: 2,
        name: "Banarasi Silk Saree with Unstitched Blouse",
        category: "Fashion",
        price: 799,
        mrp: 1999,
        rating: "4.3",
        ratingCount: 642,
        img: "sari.jpg.png",
        seller: "Kashi Weaver Hub",
        warranty: "Fabric Quality Assured",
        returnPolicy: "7 Days Easy Return",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Free Size (5.5m + 0.8m Blouse)"],
        highlights: [
            "Rich Zari Weaving Traditional Banarasi Look",
            "Soft Silk Blend Fabric Suitable for Festivals & Weddings",
            "Includes Matching Unstitched Blouse Piece",
            "Dry Clean Recommended"
        ],
        lovedTags: ["Fabric Quality", "Zari Design", "Colour", "Festive Look"],
        reviews: [
            { user: "Pooja Tiwari", rating: "4 ★", mood: "Very Nice", title: "Looks rich & festive", comment: "Rich color just like the pictures, looks great for festive and wedding events.", date: "15 Nov 2026" }
        ]
    },
    {
        id: 3,
        name: "Smart Fitness Watch Pro with Calling",
        category: "Electronics",
        price: 1499,
        mrp: 3499,
        rating: "4.2",
        ratingCount: 915,
        img: "watch.jpg.jpg",
        seller: "TechMart India",
        warranty: "1 Year Warranty",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Jet Black", "Rose Gold", "Olive Green"],
        highlights: [
            "1.85\" HD Display with 500 Nits Brightness",
            "Bluetooth Calling, Heart Rate & SpO2 Monitor",
            "100+ Sports Modes & IP67 Water Resistance",
            "Up to 7 Days Battery Life"
        ],
        lovedTags: ["Display Clarity", "Calling Feature", "Battery Life", "Style"],
        reviews: [
            { user: "Rohan Das", rating: "4 ★", mood: "Nice", title: "Worth the price", comment: "Calling works smoothly and the strap feels very comfortable.", date: "08 Nov 2026" }
        ]
    },
    {
        id: 4,
        name: "Men's Casual Cotton Shirt Slim Fit",
        category: "Fashion",
        price: 449,
        mrp: 999,
        rating: "4.1",
        ratingCount: 530,
        img: "shirt.jpg",
        seller: "UrbanThread Co.",
        warranty: "Color & Stitch Assured",
        returnPolicy: "10 Days Easy Return",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["S", "M", "L", "XL"],
        highlights: [
            "100% Breathable Cotton Blend Fabric",
            "Modern Slim Fit with Spread Collar",
            "Suitable for Casual, Office & Party Wear",
            "Machine Washable"
        ],
        lovedTags: ["Fabric Quality", "Stitching Quality", "Fit", "Stretchy Comfort"],
        reviews: [
            { user: "Vikram Singh", rating: "4 ★", mood: "Nice", title: "Nice fitting shirt", comment: "Soft fabric and the fitting is spot on.", date: "10 Nov 2026" }
        ]
    },
    {
        id: 5,
        name: "Non-Stick Cookware Set (3 Pcs - Tawa, Kadhai, Pan)",
        category: "Home",
        price: 1199,
        mrp: 2499,
        rating: "4.5",
        ratingCount: 780,
        img: "non stick.jpg.webp",
        seller: "GrihaEssentials",
        warranty: "1 Year Coating Warranty",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["3 Pcs Set (Red/Black)"],
        highlights: [
            "3-Layer Food Grade Non-Stick Coating",
            "Less Oil Cooking & Easy Cleaning",
            "Cool-Touch Bakelite Handles",
            "Gas Stove Compatible"
        ],
        lovedTags: ["Non-Stick Quality", "Build Quality", "Easy to Clean", "Value for Money"],
        reviews: [
            { user: "Sunita Devi", rating: "5 ★", mood: "Very Nice", title: "Best kitchen set", comment: "Food doesn't stick at all and the handle is easy to hold.", date: "18 Nov 2026" }
        ]
    },
    {
        id: 6,
        name: "Herbal Face Wash & Vitamin C Serum Combo",
        category: "Beauty",
        price: 349,
        mrp: 699,
        rating: "4.3",
        ratingCount: 412,
        img: "lips.jpg.jpg",
        seller: "PureGlow Naturals",
        warranty: "Dermatologically Tested",
        returnPolicy: "7 Days Return (Unopened)",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["100ml Wash + 30ml Serum"],
        highlights: [
            "Enriched with Vitamin C, Neem & Aloe Vera",
            "Helps Reduce Dullness & Gives Natural Glow",
            "Paraben & Sulphate Free Formula",
            "Suit All Skin Types"
        ],
        lovedTags: ["Skin Glow", "Gentle on Skin", "Fragrance", "Good Combo"],
        reviews: [
            { user: "Ananya Joshi", rating: "4 ★", mood: "Nice", title: "Refreshing & non-drying", comment: "Skin doesn't feel dry after washing.", date: "14 Nov 2026" }
        ]
    },
    {
        id: 7,
        name: "Portable Mini Bluetooth Speaker 10W",
        category: "Electronics",
        price: 699,
        mrp: 1499,
        rating: "4.2",
        ratingCount: 389,
        img: "bluetooth.jpg.jpg",
        seller: "SoundPulse Retail",
        warranty: "1 Year Warranty",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Charcoal Black", "Crimson Red"],
        highlights: [
            "10W Punchy Sound with Passive Radiator",
            "Compact & Carry Strap Design",
            "Bluetooth, USB, SD Card & AUX Support",
            "Up to 8 Hours Music Playback"
        ],
        lovedTags: ["Loud & Clear", "Portable Size", "Battery", "Price"],
        reviews: [
            { user: "Deepak Yadav", rating: "4 ★", mood: "Good", title: "Compact yet loud", comment: "Good clear sound for room and outdoor trips.", date: "05 Nov 2026" }
        ]
    },
    {
        id: 9,
        name: "Printed Oversized Cotton T-Shirt",
        category: "Fashion",
        price: 399,
        mrp: 899,
        rating: "4.2",
        ratingCount: 478,
        img: "t-shirt.jpg.jpg",
        seller: "UrbanThread Co.",
        warranty: "Print & Stitch Assured",
        returnPolicy: "10 Days Easy Return",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["S", "M", "L", "XL"],
        highlights: [
            "Heavyweight Combed Cotton Drop-Shoulder Fit",
            "Durable High-Definition Graphic Print",
            "Breathable All-Season Streetwear",
            "Colorfast Fabric"
        ],
        lovedTags: ["Fabric Quality", "Oversized Fit", "Print Quality", "True to Specs"],
        reviews: [
            { user: "Kabir Malhotra", rating: "4 ★", mood: "Nice", title: "Trendy streetwear tee", comment: "Thick, comfortable fabric with nice print quality.", date: "21 Nov 2026" }
        ]
    },
    {
        id: 10,
        name: "Stainless Steel Airtight Storage Container Set (6 Pcs)",
        category: "Home",
        price: 649,
        mrp: 1299,
        rating: "4.5",
        ratingCount: 512,
        img: "dabba.jpg.jpg",
        seller: "GrihaEssentials",
        warranty: "2 Years Rust-Free Warranty",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["6 Pcs Assorted Sizes"],
        highlights: [
            "100% Food Grade Rust-Proof Stainless Steel",
            "Airtight Lids Keep Grains, Spices & Snacks Fresh",
            "See-Through Top Window for Quick Identification",
            "Easy to Wash & Stack"
        ],
        lovedTags: ["Airtight Seal", "Steel Quality", "Kitchen Organizer", "Durable"],
        reviews: [
            { user: "Rekha Gupta", rating: "5 ★", mood: "Very Nice", title: "Very useful kitchen set", comment: "Keeps grains, spices, and dry fruits fresh.", date: "16 Nov 2026" }
        ]
    },
    {
        id: 11,
        name: "Matte Liquid Lipstick Pack of 3",
        category: "Beauty",
        price: 299,
        mrp: 699,
        rating: "4.1",
        ratingCount: 364,
        img: "lips.jpg.jpg",
        seller: "PureGlow Naturals",
        warranty: "Smudge-Proof Formula",
        returnPolicy: "7 Days Return (Unopened)",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Shade Set A (Nude/Rose/Wine)", "Shade Set B (Red/Coral/Berry)"],
        highlights: [
            "Velvet Matte Finish with Rich Pigmentation",
            "Transfer-Resistant & Long Lasting Wear",
            "Lightweight Non-Sticky Texture",
            "3 Trending Shades in One Pack"
        ],
        lovedTags: ["Shades", "Long Lasting", "Budget Friendly", "Matte Finish"],
        reviews: [
            { user: "Priya Kapoor", rating: "4 ★", mood: "Nice", title: "Pretty shades at low price", comment: "All three shades work well for daily and party wear.", date: "11 Nov 2026" }
        ]
    },
    {
        id: 12,
        name: "Aloe Vera Hydrating Body Lotion (400ml)",
        category: "Beauty",
        price: 249,
        mrp: 549,
        rating: "4.3",
        ratingCount: 288,
        img: "body.jpg.jpg",
        seller: "PureGlow Naturals",
        warranty: "Dermatologically Tested",
        returnPolicy: "7 Days Return (Unopened)",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["400ml Pump Bottle"],
        highlights: [
            "Deep Moisture Lock for Dry & Normal Skin",
            "Fast-Absorbing Non-Greasy Formula",
            "Pure Aloe Vera & Vitamin E Extracts",
            "Ideal for Winter & Everyday Care"
        ],
        lovedTags: ["Deep Hydration", "Non-Greasy", "Big Pack", "Soft Skin"],
        reviews: [
            { user: "Simran Kaur", rating: "4 ★", mood: "Very Nice", title: "Keeps skin soft all day", comment: "Not greasy at all and moisturizes skin well.", date: "22 Nov 2026" }
        ]
    },
    {
        id: 14,
        name: "Decorative Couple Under Tree Figurine",
        category: "Home",
        price: 599,
        mrp: 1299,
        rating: "4.6",
        ratingCount: 405,
        img: "decore.jpg.jpg",
        seller: "DecorVilla",
        warranty: "Safe Packaging Assured",
        returnPolicy: "7 Days Replacement",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Classic Romantic Couple", "Golden Tree Edition"],
        highlights: [
            "Detailed Artisanal Couple Under Tree Sculpture",
            "Ideal Showpiece for Living Room, Showcase & Table",
            "Thoughtful Gift for Anniversary, Wedding & Valentine",
            "Durable Resin Craft with Fine Finish"
        ],
        lovedTags: ["Cute Showpiece", "Gift Worthy", "Fine Finishing", "5-Star Look"],
        reviews: [
            { user: "Aditi Mishra", rating: "5 ★", mood: "Very Nice", title: "Adorable showpiece & gift", comment: "Bought it as an anniversary gift; finishing and detailing are really good.", date: "24 Nov 2026" }
        ]
    }
];

function readStorageArray(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        return [];
    }
}

function getAllProducts() {
    const customItems = readStorageArray("shopeaseAdminProducts");
    return [...customItems, ...defaultProducts];
}

let cart = readStorageArray("shopeaseCart");
let likedIds = readStorageArray("shopeaseLiked");
let orders = readStorageArray("shopeaseOrders");
let recentViewedIds = readStorageArray("shopeaseRecent");
let accountName = localStorage.getItem("shopeaseAccountName") || "Mr_Manish";
let currentCategory = localStorage.getItem("shopeaseJumpCategory") || "All";
let activeCoupon = localStorage.getItem("shopeaseCoupon") || "";
let selectedMoodFilter = "All";

const ADMIN_PASSCODE = "mannu12";

function saveCart() {
    localStorage.setItem("shopeaseCart", JSON.stringify(cart));
}

function saveLiked() {
    localStorage.setItem("shopeaseLiked", JSON.stringify(likedIds));
}

function saveOrders() {
    localStorage.setItem("shopeaseOrders", JSON.stringify(orders));
}

function saveAdminProducts(list) {
    localStorage.setItem("shopeaseAdminProducts", JSON.stringify(list));
}

function recordRecentView(id) {
    recentViewedIds = readStorageArray("shopeaseRecent").filter(x => x !== id);
    recentViewedIds.unshift(id);
    recentViewedIds = recentViewedIds.slice(0, 6);
    localStorage.setItem("shopeaseRecent", JSON.stringify(recentViewedIds));
}

function openProductPage(id) {
    recordRecentView(id);
    window.location.href = `product.html?id=${id}`;
}

function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

function goToShopWithSearch(category, keyword) {
    localStorage.setItem("shopeaseJumpCategory", category);
    localStorage.setItem("shopeaseJumpKeyword", keyword);
    window.location.href = "index.html#shopSection";
}

function selectCategoryAndScroll(category) {
    currentCategory = category;
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = "";
    document.querySelectorAll(".cat-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.innerText.includes(category)) {
            btn.classList.add("active");
        }
    });
    filterProducts();
    scrollToSection("shopSection");
}

function checkPincodeStatus(inputId, resultId) {
    const inp = document.getElementById(inputId);
    const res = document.getElementById(resultId);
    if (!inp || !res) return;
    const pin = inp.value.trim();
    if (!/^\d{6}$/.test(pin)) {
        res.style.color = "#c62828";
        res.innerText = "Please enter a valid 6-digit pincode.";
        return;
    }
    res.style.color = "#2e7d32";
    res.innerText = `✓ Free Delivery to ${pin} in 2-3 days • Cash on Delivery available.`;
}

function applyCouponCode() {
    const inp = document.getElementById("couponInput");
    const msg = document.getElementById("couponStatusMsg");
    if (!inp || !msg) return;

    const code = inp.value.trim().toUpperCase();
    if (code === "SAVE10" || code === "PLUSEXTRA") {
        activeCoupon = code;
        localStorage.setItem("shopeaseCoupon", activeCoupon);
        msg.style.color = "#2e7d32";
        msg.innerText = `Coupon ${code} applied!`;
    } else if (code === "") {
        activeCoupon = "";
        localStorage.removeItem("shopeaseCoupon");
        msg.style.color = "#555";
        msg.innerText = "Coupon removed.";
    } else {
        msg.style.color = "#c62828";
        msg.innerText = "Invalid code. Use SAVE10 or PLUSEXTRA.";
    }
    updateCartUI();
}

function computeCouponDiscount(subTotal) {
    if (subTotal <= 0 || !activeCoupon) return 0;
    if (activeCoupon === "SAVE10") {
        return Math.round(subTotal * 0.10);
    }
    if (activeCoupon === "PLUSEXTRA" && subTotal >= 999) {
        return 150;
    }
    return 0;
}

function searchAndScroll() {
    filterProducts();
    const searchInput = document.getElementById("searchInput");
    if (searchInput && searchInput.value.trim().length > 0) {
        scrollToSection("shopSection");
    }
}

function toggleLike(id) {
    likedIds = readStorageArray("shopeaseLiked");
    if (likedIds.includes(id)) {
        likedIds = likedIds.filter(itemId => itemId !== id);
    } else {
        likedIds.push(id);
    }
    saveLiked();
    updateHeaderCounts();
    filterProducts();
    renderProductDetailPage();
    renderLikedPage();
}

function moveCartItemToWishlist(id) {
    likedIds = readStorageArray("shopeaseLiked");
    if (!likedIds.includes(id)) {
        likedIds.push(id);
        saveLiked();
    }
    cart = readStorageArray("shopeaseCart").filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function removeCartItem(id) {
    cart = readStorageArray("shopeaseCart").filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function displayProducts(items) {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML = "<p>No products found. Please try a different search.</p>";
        return;
    }

    likedIds = readStorageArray("shopeaseLiked");

    items.forEach(product => {
        const discount = product.mrp > product.price
            ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
            : 15;
        const isLiked = likedIds.includes(product.id);
        grid.innerHTML += `
            <div class="product-card">
                <div>
                    <div class="clickable-product" onclick="openProductPage(${product.id})">
                        <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
                        <span class="product-cat">${product.category}</span>
                        <h4 class="product-title">${product.name}</h4>
                    </div>
                    <div>
                        <span class="rating-pill">${product.rating} ★</span>
                        <span class="rating-count">(${product.ratingCount})</span>
                    </div>
                    <div class="price-box">
                        <span class="price">₹${product.price}</span>
                        <span class="mrp">₹${product.mrp}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                    <span class="free-delivery">Free Delivery</span>
                </div>
                <div class="card-action-row">
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="like-btn ${isLiked ? "liked" : ""}" onclick="toggleLike(${product.id})" title="Wishlist">${isLiked ? "♥" : "♡"}</button>
                </div>
            </div>
        `;
    });
}

function filterCategory(category, btn) {
    currentCategory = category;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    filterProducts();
}

function filterProducts() {
    const allProducts = getAllProducts();
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");
    const searchText = searchInput ? searchInput.value.toLowerCase() : "";
    const sortMode = sortSelect ? sortSelect.value : "featured";

    let filtered = allProducts.filter(p => {
        const matchCat = currentCategory === "All" || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(searchText) || p.category.toLowerCase().includes(searchText);
        return matchCat && matchSearch;
    });

    if (sortMode === "low-high") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortMode === "high-low") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortMode === "rating") {
        filtered = [...filtered].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }

    displayProducts(filtered);
}

function setMoodFilter(mood) {
    selectedMoodFilter = mood;
    renderProductDetailPage();
}

function renderProductDetailPage() {
    const container = document.getElementById("productDetailContainer");
    if (!container) return;

    const allProducts = getAllProducts();
    const params = new URLSearchParams(window.location.search);
    const prodId = parseInt(params.get("id"), 10);
    const product = allProducts.find(p => p.id === prodId) || allProducts[0];
    recordRecentView(product.id);

    likedIds = readStorageArray("shopeaseLiked");
    const isLiked = likedIds.includes(product.id);

    const savedReviews = readStorageArray(`reviews_${product.id}`);
    const baseReviews = Array.isArray(product.reviews) ? product.reviews : [];
    const allReviews = [...savedReviews, ...baseReviews].map(r => ({
        ...r,
        mood: r.mood || (r.rating.startsWith("5") || r.rating.startsWith("4") ? "Very Nice" : "Good")
    }));

    const shownReviews = selectedMoodFilter === "All"
        ? allReviews
        : allReviews.filter(r => r.mood === selectedMoodFilter);

    const discount = product.mrp > product.price
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 15;
    const emiAmount = Math.max(99, Math.round(product.price / 3));

    const variants = Array.isArray(product.variants) && product.variants.length > 0
        ? product.variants
        : ["Standard Pack"];
    const highlights = Array.isArray(product.highlights) && product.highlights.length > 0
        ? product.highlights
        : ["Quality checked product", "Free delivery & easy support"];
    const lovedTags = Array.isArray(product.lovedTags) && product.lovedTags.length > 0
        ? product.lovedTags
        : ["Value for Money", "Good Quality"];

    const variantsHTML = variants.map((v, idx) => `
        <button class="size-chip ${idx === 0 ? "active" : ""}" onclick="selectVariant(this)">${v}</button>
    `).join("");

    const highlightsHTML = highlights.map(h => `<li>${h}</li>`).join("");
    const tagsHTML = lovedTags.map(t => `<span class="loved-tag">✓ ${t}</span>`).join("");

    const moodBoxes = [
        { label: "All", icon: "⭐" },
        { label: "Very Nice", icon: "😍" },
        { label: "Nice", icon: "😊" },
        { label: "Good", icon: "👍" },
        { label: "Bad", icon: "😕" },
        { label: "Very Bad", icon: "😡" }
    ];

    const moodSummaryHTML = moodBoxes.map(m => {
        const count = m.label === "All"
            ? allReviews.length
            : allReviews.filter(r => r.mood === m.label).length;
        return `
            <button type="button" class="rating-type-box ${selectedMoodFilter === m.label ? "active" : ""}" onclick="setMoodFilter('${m.label}')">
                <span>${m.icon} ${m.label}</span>
                <small>(${count})</small>
            </button>
        `;
    }).join("");

    const reviewsHTML = shownReviews.length === 0
        ? "<p style='padding:12px 0; color:#666;'>No reviews in this rating box yet.</p>"
        : shownReviews.map(r => `
            <div class="review-card">
                <div class="review-top">
                    <span class="rating-pill">${r.rating}</span>
                    <span class="mood-badge">${r.mood}</span>
                    <strong>${r.title}</strong>
                </div>
                <p class="review-comment">${r.comment}</p>
                <div class="review-meta">
                    <strong>${r.user}</strong> • Verified Buyer • <span>${r.date}</span>
                </div>
            </div>
        `).join("");

    container.innerHTML = `
        <div class="detail-main-card">
            <div class="detail-left">
                <div class="detail-img-box">
                    <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x400?text=${encodeURIComponent(product.name)}'">
                </div>
                <div class="detail-action-btns">
                    <button class="detail-cart-btn" onclick="addToCart(${product.id})">🛒 Add to Cart</button>
                    <button class="detail-buy-btn" onclick="buyNowItem(${product.id})">⚡ Buy Now</button>
                    <button class="detail-like-btn ${isLiked ? "liked" : ""}" onclick="toggleLike(${product.id})">${isLiked ? "♥ Saved" : "♡ Wishlist"}</button>
                </div>
            </div>

            <div class="detail-right">
                <span class="product-cat">Home / ${product.category} / ${product.name}</span>
                <h1>${product.name}</h1>

                <div>
                    <span class="rating-pill">${product.rating} ★</span>
                    <span class="rating-count">${product.ratingCount} Ratings & ${allReviews.length} Reviews</span>
                </div>

                <div class="price-box" style="margin-top:12px;">
                    <span class="price" style="font-size:26px;">₹${product.price}</span>
                    <span class="mrp" style="font-size:16px;">₹${product.mrp}</span>
                    <span class="discount" style="font-size:15px;">${discount}% off</span>
                </div>
                <span class="free-delivery">Special Offer Price • Free Delivery</span>

                <div class="offers-box">
                    <strong>Available Offers:</strong><br>
                    • <strong>Coupon Offer:</strong> Use <b>SAVE10</b> for 10% off in Cart<br>
                    • <strong>No Cost / Easy EMI:</strong> Starting from ₹${emiAmount}/month<br>
                    • <strong>Live Shipping Status:</strong> Track all orders in My Orders
                </div>

                <div class="size-box">
                    <strong>Select Variant / Size:</strong>
                    <div class="size-chips">${variantsHTML}</div>
                </div>

                <div class="pincode-box">
                    <input type="text" id="detailPincodeInput" maxlength="6" placeholder="Check Delivery Pincode (e.g. 388001)">
                    <button type="button" onclick="checkPincodeStatus('detailPincodeInput', 'detailPincodeResult')">Check</button>
                    <div id="detailPincodeResult" class="pincode-result"></div>
                </div>

                <div class="info-grid-box">
                    <h3>Delivery & Seller Details</h3>
                    <p style="font-size:14px; margin-bottom:10px;">🚚 <strong>${product.deliveryText || "Free Delivery | Cash on Delivery Available"}</strong></p>
                    <p style="font-size:14px; margin-bottom:12px;">🏪 Sold & Fulfilled by: <strong>${product.seller || "ShopEase Retail"}</strong></p>

                    <div class="trust-mini-row">
                        <div>🛡️ <strong>${product.warranty || "1 Year Warranty"}</strong></div>
                        <div>🔄 <strong>${product.returnPolicy || "7 Days Easy Return"}</strong></div>
                        <div>💵 <strong>Cash on Delivery</strong></div>
                    </div>

                    <h3>Product Highlights</h3>
                    <ul class="highlights-list">${highlightsHTML}</ul>
                </div>
            </div>
        </div>

        <section class="reviews-section">
            <h2>Ratings & Customer Reviews</h2>
            <div style="margin-top:8px;">
                <span class="rating-pill" style="font-size:15px; padding:4px 10px;">${product.rating} ★</span>
                <span class="rating-count" style="font-size:14px;">Based on ${product.ratingCount} verified buyers</span>
            </div>

            <div class="meesho-rating-summary">
                ${moodSummaryHTML}
            </div>

            <div class="loved-tags">
                ${tagsHTML}
            </div>

            <div id="reviewsList">
                ${reviewsHTML}
            </div>

            <div class="add-review-box">
                <h4>Write a Customer Review</h4>
                <div class="review-form-row">
                    <input type="text" id="revUserName" placeholder="Your Name" value="${accountName}">
                    <select id="revMood">
                        <option value="Very Nice">Very Nice (5 ★)</option>
                        <option value="Nice">Nice (4 ★)</option>
                        <option value="Good">Good (3 ★)</option>
                        <option value="Bad">Bad (2 ★)</option>
                        <option value="Very Bad">Very Bad (1 ★)</option>
                    </select>
                    <input type="text" id="revTitle" placeholder="Review Headline (e.g. Great quality)">
                </div>
                <textarea id="revComment" rows="2" placeholder="Share your experience about this product..."></textarea>
                <button class="submit-review-btn" onclick="submitCustomerReview(${product.id})">Submit Review</button>
            </div>
        </section>
    `;
}

function selectVariant(btn) {
    btn.parentElement.querySelectorAll(".size-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function submitCustomerReview(productId) {
    const user = document.getElementById("revUserName").value.trim() || accountName;
    const moodEl = document.getElementById("revMood");
    const mood = moodEl ? moodEl.value : "Very Nice";

    const moodToStars = {
        "Very Nice": "5 ★",
        "Nice": "4 ★",
        "Good": "3 ★",
        "Bad": "2 ★",
        "Very Bad": "1 ★"
    };
    const rating = moodToStars[mood] || "4 ★";
    const title = document.getElementById("revTitle").value.trim() || mood;
    const comment = document.getElementById("revComment").value.trim();

    if (!comment) {
        alert("Please write something in your review!");
        return;
    }

    const newReview = {
        user,
        rating,
        mood,
        title,
        comment,
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    const savedReviews = readStorageArray(`reviews_${productId}`);
    savedReviews.unshift(newReview);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(savedReviews));

    renderProductDetailPage();
}

function addToCart(id) {
    cart = readStorageArray("shopeaseCart");
    const product = getAllProducts().find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    updateCartUI();
    alert(`${product.name} has been added to your cart!`);
}

function buyNowItem(id) {
    cart = readStorageArray("shopeaseCart");
    const product = getAllProducts().find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (!existingItem) {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    window.location.href = "cart.html";
}

function changeQty(id, delta) {
    cart = readStorageArray("shopeaseCart");
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

function togglePaymentBox() {
    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    const method = selected ? selected.value : "Cash on Delivery";

    const upiBox = document.getElementById("upiInputBox");
    const qrBox = document.getElementById("qrCodeBox");

    if (upiBox) upiBox.style.display = method === "UPI" ? "block" : "none";
    if (qrBox) qrBox.style.display = method === "QR Code" ? "block" : "none";

    updateQrCodeAmount();
}

function updateQrCodeAmount() {
    const grandTotalEl = document.getElementById("grandTotal");
    const qrAmountEl = document.getElementById("qrPayAmount");
    const qrImgEl = document.getElementById("dynamicQrImg");
    if (!grandTotalEl || !qrAmountEl || !qrImgEl) return;

    const total = parseInt(grandTotalEl.innerText, 10) || 0;
    qrAmountEl.innerText = total;

    const upiString = encodeURIComponent(`upi://pay?pa=shopease.explore@okicici&pn=ShopEase%20Explore%20Plus&am=${total}&cu=INR`);
    qrImgEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${upiString}`;
}

function updateHeaderCounts() {
    cart = readStorageArray("shopeaseCart");
    likedIds = readStorageArray("shopeaseLiked");
    orders = readStorageArray("shopeaseOrders");

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("#cartCount").forEach(el => { el.innerText = totalCount; });
    document.querySelectorAll("#likedCount").forEach(el => { el.innerText = likedIds.length; });
    document.querySelectorAll("#ordersCount").forEach(el => { el.innerText = orders.length; });
    document.querySelectorAll("#navAccountName").forEach(el => { el.innerText = accountName; });

    const modalCartCount = document.getElementById("modalCartItemsCount");
    if (modalCartCount) modalCartCount.innerText = totalCount;
}

function updateCartUI() {
    updateHeaderCounts();
    cart = readStorageArray("shopeaseCart");

    const container = document.getElementById("cartItemsContainer");
    let subTotal = 0;

    cart.forEach(item => {
        subTotal += item.price * item.qty;
    });

    const discountAmt = computeCouponDiscount(subTotal);
    const taxableAmount = Math.max(0, subTotal - discountAmt);
    const gst = Math.round(taxableAmount * 0.18);
    const grandTotal = taxableAmount + gst;

    const subEl = document.getElementById("subTotal");
    const discRow = document.getElementById("couponDiscountRow");
    const discCodeEl = document.getElementById("appliedCouponCode");
    const discAmtEl = document.getElementById("couponDiscountAmt");
    const gstEl = document.getElementById("gstAmount");
    const grandEl = document.getElementById("grandTotal");

    if (subEl) subEl.innerText = subTotal;
    if (discRow && discAmtEl) {
        if (discountAmt > 0) {
            discRow.style.display = "flex";
            if (discCodeEl) discCodeEl.innerText = activeCoupon;
            discAmtEl.innerText = discountAmt;
        } else {
            discRow.style.display = "none";
            discAmtEl.innerText = "0";
        }
    }
    if (gstEl) gstEl.innerText = gst;
    if (grandEl) grandEl.innerText = grandTotal;

    if (container) {
        container.innerHTML = "";
        if (cart.length === 0) {
            container.innerHTML = "<p>Your cart is empty. Add items from the shop to start ordering.</p>";
        } else {
            cart.forEach(item => {
                const discount = item.mrp > item.price
                    ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                    : 15;
                const itemTotal = item.price * item.qty;
                container.innerHTML += `
                    <div class="rich-cart-item">
                        <img class="rich-thumb" src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100?text=${encodeURIComponent(item.name)}'">
                        <div class="rich-item-body">
                            <strong>${item.name}</strong>
                            <div>
                                <span class="rating-pill">${item.rating} ★</span>
                                <span class="free-delivery">Free Delivery</span>
                            </div>
                            <div class="price-box">
                                <span class="price">₹${item.price}</span>
                                <span class="mrp">₹${item.mrp}</span>
                                <span class="discount">${discount}% off</span>
                                <small style="margin-left:8px; color:#555;">(Item Total: ₹${itemTotal})</small>
                            </div>
                            <div class="qty-controls">
                                <button onclick="changeQty(${item.id}, -1)">-</button>
                                <span>${item.qty}</span>
                                <button onclick="changeQty(${item.id}, 1)">+</button>
                            </div>
                            <div class="rich-item-actions">
                                <button class="mini-action-btn" onclick="removeCartItem(${item.id})">Remove</button>
                                <button class="mini-action-btn" onclick="moveCartItemToWishlist(${item.id})">Move to Wishlist</button>
                                <button class="mini-action-btn buy" onclick="togglePaymentBox()">Pay Now</button>
                            </div>
                        </div>
                    </div>
                `;
            });
        }
    }

    updateQrCodeAmount();
}

function playOrderSuccessSoundAndVoice(customerName) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
            const ctx = new AudioCtx();
            const notes = [523.25, 659.25, 783.99];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);
                gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.12);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + idx * 0.12);
                osc.stop(ctx.currentTime + idx * 0.12 + 0.36);
            });
        }
    } catch (e) {}

    try {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const msg = new SpeechSynthesisUtterance(
                `Thank you ${customerName}. Your order has been placed successfully!`
            );
            msg.lang = "en-IN";
            msg.rate = 1;
            msg.pitch = 1.05;
            setTimeout(() => window.speechSynthesis.speak(msg), 350);
        }
    } catch (e) {}
}

function populateInvoiceView(orderObj) {
    document.getElementById("invNumber").innerText = orderObj.invoiceNo;
    document.getElementById("invDate").innerText = orderObj.date;
    document.getElementById("invCustName").innerText = orderObj.customer;
    document.getElementById("invCustPhone").innerText = orderObj.phone;
    document.getElementById("invCustAddress").innerText = orderObj.address;
    document.getElementById("invPaymentMethod").innerText = orderObj.payment;

    const tbody = document.getElementById("invoiceTableBody");
    tbody.innerHTML = "";
    orderObj.lineItems.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.qty}</td>
            </tr>
        `;
    });

    document.getElementById("invSubTotal").innerText = orderObj.subTotal;
    document.getElementById("invDiscount").innerText = orderObj.discount || 0;
    document.getElementById("invGst").innerText = orderObj.gst;
    document.getElementById("invGrandTotal").innerText = orderObj.grandTotal;
}

function generateInvoice() {
    cart = readStorageArray("shopeaseCart");
    if (cart.length === 0) {
        alert("Please add some products to the cart first!");
        return;
    }

    const nameEl = document.getElementById("custName");
    const phoneEl = document.getElementById("custPhone");
    const addressEl = document.getElementById("custAddress");

    const name = nameEl ? nameEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const address = addressEl ? addressEl.value.trim() : "";

    if (!name || !phone || !address) {
        alert("Please enter Name, Phone, and Delivery Address!");
        return;
    }

    const selectedPay = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = selectedPay ? selectedPay.value : "Cash on Delivery";
    let paymentLabel = paymentMethod;

    if (paymentMethod === "UPI") {
        const upiInput = document.getElementById("upiIdInput");
        const upiId = upiInput ? upiInput.value.trim() : "";
        if (!upiId) {
            alert("Please enter your UPI ID!");
            return;
        }
        paymentLabel = `UPI (${upiId})`;
    } else if (paymentMethod === "QR Code") {
        paymentLabel = "QR Code Scan & Pay";
    }

    let subTotal = 0;
    const lineItems = cart.map(item => {
        subTotal += item.price * item.qty;
        return {
            id: item.id,
            name: item.name,
            img: item.img,
            price: item.price,
            qty: item.qty
        };
    });

    const discount = computeCouponDiscount(subTotal);
    const taxableAmount = Math.max(0, subTotal - discount);
    const gst = Math.round(taxableAmount * 0.18);
    const grandTotal = taxableAmount + gst;
    const invNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const invDate = new Date().toLocaleDateString("en-IN");

    const orderRecord = {
        invoiceNo: invNumber,
        date: invDate,
        customer: name,
        phone,
        address,
        payment: paymentLabel,
        subTotal,
        discount,
        gst,
        grandTotal,
        status: "Confirmed",
        lineItems
    };

    populateInvoiceView(orderRecord);

    orders = readStorageArray("shopeaseOrders");
    orders.unshift(orderRecord);
    saveOrders();
    updateHeaderCounts();

    const invoiceModal = document.getElementById("invoiceModal");
    if (invoiceModal) {
        invoiceModal.style.display = "flex";
        const banner = invoiceModal.querySelector(".order-success-banner");
        if (banner) {
            const clone = banner.cloneNode(true);
            banner.parentNode.replaceChild(clone, banner);
        }
    }
    playOrderSuccessSoundAndVoice(name);
}

function reorderItems(invoiceNo) {
    const allProducts = getAllProducts();
    orders = readStorageArray("shopeaseOrders");
    const found = orders.find(o => o.invoiceNo === invoiceNo);
    if (!found || !Array.isArray(found.lineItems)) return;

    cart = readStorageArray("shopeaseCart");
    found.lineItems.forEach(li => {
        const prod = allProducts.find(p => p.id === li.id);
        if (!prod) return;
        const existing = cart.find(c => c.id === prod.id);
        if (existing) {
            existing.qty += li.qty;
        } else {
            cart.push({ ...prod, qty: li.qty });
        }
    });
    saveCart();
    window.location.href = "cart.html";
}

function cancelOrderById(invoiceNo) {
    orders = readStorageArray("shopeaseOrders").map(o => {
        if (o.invoiceNo === invoiceNo) {
            return { ...o, status: "Cancelled" };
        }
        return o;
    });
    saveOrders();
    updateHeaderCounts();
    renderOrdersPage();
}

function deleteOrderHistoryItem(invoiceNo) {
    if (!confirm(`Delete order ${invoiceNo} from history?`)) return;
    orders = readStorageArray("shopeaseOrders").filter(o => o.invoiceNo !== invoiceNo);
    saveOrders();
    updateHeaderCounts();
    renderOrdersPage();
}

function clearAllOrdersHistory() {
    orders = readStorageArray("shopeaseOrders");
    if (orders.length === 0) {
        alert("Order history is already empty.");
        return;
    }
    if (!confirm("Are you sure you want to delete your entire order history?")) return;
    orders = [];
    saveOrders();
    updateHeaderCounts();
    renderOrdersPage();
}

function closeInvoice() {
    const invoiceModal = document.getElementById("invoiceModal");
    if (invoiceModal) invoiceModal.style.display = "none";
    cart = [];
    saveCart();
    updateCartUI();
}

// Wishlist Page Functions
function renderLikedPage() {
    const allProducts = getAllProducts();
    likedIds = readStorageArray("shopeaseLiked");
    const container = document.getElementById("likedItemsContainer");
    if (!container) return;

    const likedProducts = allProducts.filter(p => likedIds.includes(p.id));
    if (likedProducts.length === 0) {
        container.innerHTML = "<p>Your wishlist is empty. Tap ♡ on any product to save it here.</p>";
        return;
    }

    container.innerHTML = likedProducts.map(item => `
        <div class="rich-cart-item">
            <img class="rich-thumb" src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100?text=${encodeURIComponent(item.name)}'">
            <div class="rich-item-body">
                <strong>${item.name}</strong><br>
                <small>₹${item.price} • ${item.category}</small>
                <div class="rich-item-actions">
                    <button class="mini-action-btn buy" onclick="addToCart(${item.id});">Add to Cart</button>
                    <button class="mini-action-btn" onclick="openProductPage(${item.id})">View Details</button>
                    <button class="mini-action-btn" onclick="toggleLike(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join("");
}

// My Orders Page Functions (Non-bouncing Shipping Line & Point)
function renderOrdersPage() {
    orders = readStorageArray("shopeaseOrders");
    const container = document.getElementById("ordersListContainer");
    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders placed yet. Complete a purchase from Cart to see your order with photos here.</p>";
        return;
    }

    container.innerHTML = orders.map(ord => {
        const isCancelled = ord.status === "Cancelled";
        const progressPct = isCancelled ? "0%" : "66.66%";
        const statusBadge = isCancelled
            ? `<span class="cancelled-text">Cancelled</span>`
            : `<span class="free-text">Shipping Active • In Transit</span>`;

        const itemsHTML = (ord.lineItems || []).map(li => `
            <div class="order-item-chip" onclick="openProductPage(${li.id})" style="cursor:pointer;">
                <img src="${li.img}" alt="${li.name}" onerror="this.src='https://via.placeholder.com/60?text=Item'">
                <div>
                    <div><strong>${li.name}</strong></div>
                    <small>Qty: ${li.qty} • ₹${li.price * li.qty}</small>
                </div>
            </div>
        `).join("");

        return `
            <div class="order-card">
                <div><strong>Order ID:</strong> ${ord.invoiceNo} | <strong>Date:</strong> ${ord.date} | ${statusBadge}</div>
                <div><strong>Account:</strong> ${ord.customer} • <strong>Payment:</strong> ${ord.payment}</div>

                <div class="shipping-anim-box">
                    <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600;">
                        <span>🚚 Live Shipping Status</span>
                        <span class="${isCancelled ? "cancelled-text" : "free-text"}">${isCancelled ? "Order Cancelled" : "Shipped • On The Way"}</span>
                    </div>
                    <div class="shipping-track-bar ${isCancelled ? "is-cancelled" : ""}" style="--track-progress: ${progressPct};">
                        <div class="shipping-line-fill"></div>
                        <div class="shipping-moving-point"></div>
                    </div>
                    <div class="tracking-steps">
                        <div class="${isCancelled ? "step-pending" : "step-done"}">✓ Confirmed</div>
                        <div class="${isCancelled ? "step-pending" : "step-done"}">✓ Packed</div>
                        <div class="${isCancelled ? "step-pending" : "step-done"}">● Shipped</div>
                        <div class="step-pending">○ Delivered</div>
                    </div>
                </div>

                <div class="order-items-strip">${itemsHTML}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                    <strong>Total Amount: ₹${ord.grandTotal}</strong>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button class="mini-action-btn buy" onclick="reorderItems('${ord.invoiceNo}')">Reorder</button>
                        ${!isCancelled ? `<button class="mini-action-btn danger" onclick="cancelOrderById('${ord.invoiceNo}')">Cancel Order</button>` : ""}
                        <button class="mini-action-btn danger" onclick="deleteOrderHistoryItem('${ord.invoiceNo}')">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// Account Page Functions
function renderRecentViewed() {
    const container = document.getElementById("recentViewedContainer");
    if (!container) return;

    const allProducts = getAllProducts();
    const ids = readStorageArray("shopeaseRecent");
    const list = ids.length > 0
        ? ids.map(id => allProducts.find(p => p.id === id)).filter(Boolean)
        : allProducts.slice(0, 4);

    container.innerHTML = list.map(p => `
        <div class="recent-card" onclick="openProductPage(${p.id})">
            <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/80?text=Item'">
            <div><strong>${p.name.slice(0, 18)}...</strong></div>
            <small>₹${p.price}</small>
        </div>
    `).join("");
}

function editAccountNameDemo() {
    const updated = prompt("Enter display name (Demo):", accountName);
    if (updated && updated.trim()) {
        accountName = updated.trim();
        localStorage.setItem("shopeaseAccountName", accountName);
        updateHeaderCounts();
        renderAccountPage();
    }
}

function renderAccountPage() {
    likedIds = readStorageArray("shopeaseLiked");
    orders = readStorageArray("shopeaseOrders");

    const titleEl = document.getElementById("accDisplayName");
    if (titleEl) titleEl.innerText = `Hey, ${accountName}`;

    const lEl = document.getElementById("accLikedCount");
    const oEl = document.getElementById("accOrdersCount");
    if (lEl) lEl.innerText = likedIds.length;
    if (oEl) oEl.innerText = orders.length;

    renderRecentViewed();
}

// Admin Portal Functions (Password: mannu12)
function verifyAdminPassword(event) {
    event.preventDefault();
    const input = document.getElementById("adminPasswordInput");
    const err = document.getElementById("adminLoginError");
    if (!input) return;

    if (input.value === ADMIN_PASSCODE) {
        sessionStorage.setItem("shopeaseAdminAuth", "true");
        input.value = "";
        if (err) err.innerText = "";
        renderAdminPage();
    } else if (err) {
        err.innerText = "Wrong password! Access denied.";
    }
}

function logoutAdmin() {
    sessionStorage.removeItem("shopeaseAdminAuth");
    renderAdminPage();
}

function addNewAdminItem(event) {
    event.preventDefault();
    if (sessionStorage.getItem("shopeaseAdminAuth") !== "true") {
        alert("Please unlock Admin Panel first.");
        return;
    }

    const name = document.getElementById("newProdName").value.trim();
    const category = document.getElementById("newProdCategory").value;
    const price = parseInt(document.getElementById("newProdPrice").value, 10);
    const mrp = parseInt(document.getElementById("newProdMrp").value, 10);
    const img = document.getElementById("newProdImg").value.trim() || "home1.jpg";
    const seller = document.getElementById("newProdSeller").value.trim() || "ShopEase Official Store";
    const rawHighlights = document.getElementById("newProdHighlights").value.trim();

    if (!name || isNaN(price) || price <= 0 || isNaN(mrp) || mrp <= 0) {
        alert("Please enter valid product name, price, and MRP.");
        return;
    }

    const highlights = rawHighlights
        ? rawHighlights.split(",").map(s => s.trim()).filter(Boolean)
        : ["Added by Admin", "Verified Quality", "Free Home Delivery"];

    const customItems = readStorageArray("shopeaseAdminProducts");
    const newItem = {
        id: Date.now(),
        name,
        category,
        price,
        mrp: mrp < price ? price + 200 : mrp,
        rating: "4.5",
        ratingCount: 1,
        img,
        seller,
        warranty: "Admin Verified Item",
        returnPolicy: "7 Days Easy Return",
        deliveryText: "Free Delivery | Cash on Delivery Available",
        variants: ["Standard Pack"],
        highlights,
        lovedTags: ["New Arrival", "Admin Pick", "Value for Money"],
        reviews: []
    };

    customItems.unshift(newItem);
    saveAdminProducts(customItems);
    document.getElementById("addItemForm").reset();
    document.getElementById("newProdImg").value = "home1.jpg";
    document.getElementById("newProdSeller").value = "ShopEase Official Store";

    renderAdminCustomItems();
    alert(`"${name}" added to the store!`);
}

function deleteAdminCustomItem(id) {
    if (!confirm("Remove this admin-added item from the store?")) return;
    const updated = readStorageArray("shopeaseAdminProducts").filter(item => item.id !== id);
    saveAdminProducts(updated);
    renderAdminCustomItems();
}

function renderAdminCustomItems() {
    const listEl = document.getElementById("adminCustomItemsList");
    const countEl = document.getElementById("adminCustomCount");
    if (!listEl) return;

    const customItems = readStorageArray("shopeaseAdminProducts");
    if (countEl) countEl.innerText = customItems.length;

    if (customItems.length === 0) {
        listEl.innerHTML = "<p>No custom items added yet. Use the form above to add a new product.</p>";
        return;
    }

    listEl.innerHTML = customItems.map(item => `
        <div class="rich-cart-item">
            <img class="rich-thumb" src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100?text=${encodeURIComponent(item.name)}'">
            <div class="rich-item-body">
                <strong>${item.name}</strong><br>
                <small>Category: ${item.category} • Price: ₹${item.price} (MRP: ₹${item.mrp})</small>
                <div class="rich-item-actions">
                    <button class="mini-action-btn" onclick="openProductPage(${item.id})">View Product Page</button>
                    <button class="mini-action-btn danger" onclick="deleteAdminCustomItem(${item.id})">Delete Item</button>
                </div>
            </div>
        </div>
    `).join("");
}

function renderAdminPage() {
    const loginBox = document.getElementById("adminLoginBox");
    const dashBox = document.getElementById("adminDashboardBox");
    if (!loginBox || !dashBox) return;

    const isAuthed = sessionStorage.getItem("shopeaseAdminAuth") === "true";
    loginBox.style.display = isAuthed ? "none" : "block";
    dashBox.style.display = isAuthed ? "block" : "none";

    if (isAuthed) {
        renderAdminCustomItems();
    }
}

function showMockSocial(platform) {
    alert(`${platform} official-style preview for ShopEase Explore Plus+ (@${accountName} demo).`);
}

// Apply jump filters if coming from categories.html
const jumpCat = localStorage.getItem("shopeaseJumpCategory");
const jumpKw = localStorage.getItem("shopeaseJumpKeyword");
if (jumpCat || jumpKw) {
    if (jumpCat) {
        currentCategory = jumpCat;
        document.querySelectorAll(".cat-btn").forEach(btn => {
            btn.classList.remove("active");
            if (btn.innerText.includes(jumpCat)) btn.classList.add("active");
        });
    }
    const sInp = document.getElementById("searchInput");
    if (sInp && jumpKw) sInp.value = jumpKw;
    localStorage.removeItem("shopeaseJumpCategory");
    localStorage.removeItem("shopeaseJumpKeyword");
}

filterProducts();
renderProductDetailPage();
renderLikedPage();
renderOrdersPage();
renderAccountPage();
renderAdminPage();
updateCartUI();
togglePaymentBox();