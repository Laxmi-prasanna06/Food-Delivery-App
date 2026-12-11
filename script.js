/* =================================
   FOODIE - FOOD DELIVERY APPLICATION
================================= */


/* FOOD DATABASE */

const foods = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        emoji: "🍕",
        rating: 4.8,
        badge: "Popular",
        description: "Fresh pizza with cheese, tomato and herbs."
    },

    {
        id: 2,
        name: "Classic Burger",
        category: "Burgers",
        price: 179,
        emoji: "🍔",
        rating: 4.7,
        badge: "Popular",
        description: "Juicy chicken patty with cheese and special sauce."
    },

    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 299,
        emoji: "🍛",
        rating: 4.9,
        badge: "Chef's Choice",
        description: "Aromatic basmati rice with tender chicken."
    },

    {
        id: 4,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 149,
        emoji: "🍰",
        rating: 4.8,
        badge: "Sweet",
        description: "Soft chocolate cake with creamy frosting."
    },

    {
        id: 5,
        name: "Chicken 65",
        category: "Starters",
        price: 179,
        emoji: "🍗",
        rating: 4.8,
        badge: "Best Seller",
        description: "Crispy, spicy and perfectly seasoned chicken."
    },

    {
        id: 6,
        name: "Gulab Jamun",
        category: "Desserts",
        price: 99,
        emoji: "🍮",
        rating: 4.8,
        badge: "Sweet",
        description: "Soft sweet dumplings soaked in sugar syrup."
    },

    {
        id: 7,
        name: "Veg Burger",
        category: "Burgers",
        price: 129,
        emoji: "🍔",
        rating: 4.5,
        badge: "Fresh",
        description: "Delicious vegetable patty with fresh vegetables."
    },

    {
        id: 8,
        name: "Paneer Pizza",
        category: "Pizza",
        price: 279,
        emoji: "🍕",
        rating: 4.7,
        badge: "Special",
        description: "Cheesy pizza topped with paneer and vegetables."
    },

    {
        id: 9,
        name: "Veg Biryani",
        category: "Biryani",
        price: 199,
        emoji: "🍛",
        rating: 4.6,
        badge: "Popular",
        description: "Delicious vegetable biryani with aromatic spices."
    },

    {
        id: 10,
        name: "French Fries",
        category: "Starters",
        price: 99,
        emoji: "🍟",
        rating: 4.5,
        badge: "Crispy",
        description: "Golden crispy potato fries."
    },

    {
        id: 11,
        name: "Ice Cream",
        category: "Desserts",
        price: 89,
        emoji: "🍨",
        rating: 4.7,
        badge: "Sweet",
        description: "Creamy and delicious ice cream."
    },

    {
        id: 12,
        name: "Chicken Pizza",
        category: "Pizza",
        price: 329,
        emoji: "🍕",
        rating: 4.9,
        badge: "Best Seller",
        description: "Loaded chicken pizza with melted cheese."
    }

];


/* STORAGE */

function loadStorage(key, fallback) {

    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }

}

function saveStorage(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}


let cart = loadStorage("foodieCart", []);
let wishlist = loadStorage("foodieWishlist", []);
let orders = loadStorage("foodieOrders", []);

let couponApplied = false;
let selectedPayment = "upi";
let currentOrderId = null;

let toastTimer;


/* CURRENCY */

function formatPrice(amount) {

    return "₹" + amount.toFixed(2).replace(/\.00$/, "");

}


/* SAFE HTML */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


/* TOAST */

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =================================
   DISPLAY FOOD MENU
================================= */

function displayFoods(list = foods) {

    const grid = document.getElementById("foodGrid");

    grid.innerHTML = "";

    if (list.length === 0) {

        grid.innerHTML = `
            <div class="no-results">
                <h2>😕 No food found</h2>
                <p>Try another search.</p>
            </div>
        `;

        return;

    }

    list.forEach(food => {

        const isFavourite = wishlist.includes(food.id);

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div class="food-image">

                ${food.emoji}

                <span class="food-badge">
                    ${escapeHTML(food.badge)}
                </span>

            </div>

            <div class="food-info">

                <div class="food-title">

                    <h3>${escapeHTML(food.name)}</h3>

                    <span class="rating">
                        ⭐ ${food.rating}
                    </span>

                </div>

                <p>${escapeHTML(food.description)}</p>

                <div class="food-bottom">

                    <strong>${formatPrice(food.price)}</strong>

                    <div class="food-actions">

                        <button
                            class="wishlist-btn"
                            onclick="toggleWishlist(${food.id})">

                            ${isFavourite ? "❤️" : "♡"}

                        </button>

                        <button
                            class="details-btn"
                            onclick="showDetails(${food.id})">

                            <i class="fa-solid fa-eye"></i>

                        </button>

                        <button
                            onclick="addToCart(${food.id})">

                            + Add

                        </button>

                    </div>

                </div>

            </div>

        `;

        grid.appendChild(card);

    });

}


/* SEARCH */

document.getElementById("searchFood")
.addEventListener("input", filterAndSort);


function filterAndSort() {

    const search = document
        .getElementById("searchFood")
        .value.toLowerCase();

    const category = document
        .getElementById("categoryFilter")
        .value;

    const sort = document
        .getElementById("sortFood")
        .value;

    let result = foods.filter(food => {

        const matchesSearch =
            food.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || food.category === category;

        return matchesSearch && matchesCategory;

    });


    if (sort === "low") {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "name") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayFoods(result);

}


document.getElementById("sortFood")
.addEventListener("change", filterAndSort);

document.getElementById("categoryFilter")
.addEventListener("change", filterAndSort);


function filterFood(category) {

    document.getElementById("categoryFilter").value = category;

    filterAndSort();

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

}


function resetFilters() {

    document.getElementById("searchFood").value = "";

    document.getElementById("categoryFilter").value = "All";

    document.getElementById("sortFood").value = "default";

    displayFoods();

}


/* =================================
   FOOD DETAILS
================================= */

function showDetails(id) {

    const food = foods.find(item => item.id === id);

    if (!food) return;

    document.getElementById("detailsContent").innerHTML = `

        <div class="details-content">

            <div class="details-emoji">${food.emoji}</div>

            <h2>${escapeHTML(food.name)}</h2>

            <p>⭐ ${food.rating} / 5</p>

            <p>${escapeHTML(food.description)}</p>

            <h2>${formatPrice(food.price)}</h2>

            <button onclick="addToCart(${food.id});closeDetails()">
                Add to Cart 🛒
            </button>

        </div>

    `;

    document.getElementById("detailsModal").classList.add("active");

}


function closeDetails() {

    document.getElementById("detailsModal").classList.remove("active");

}


/* =================================
   WISHLIST
================================= */

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

        showToast("Removed from wishlist");

    } else {

        wishlist.push(id);

        showToast("Added to wishlist ❤️");

    }

    saveStorage("foodieWishlist", wishlist);

    filterAndSort();

}


/* =================================
   CART
================================= */

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: food.id,
            name: food.name,
            price: food.price,
            emoji: food.emoji,
            quantity: 1

        });

    }

    saveStorage("foodieCart", cart);

    updateCart();

    showToast(food.name + " added to cart");

    openCart();

}


function updateQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== id);

    }

    saveStorage("foodieCart", cart);

    updateCart();

}


function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveStorage("foodieCart", cart);

    updateCart();

    showToast("Item removed");

}


function getSubtotal() {

    return cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);

}


function getDeliveryFee() {

    const subtotal = getSubtotal();

    if (subtotal === 0 || subtotal >= 499) return 0;

    return 30;

}


function getDiscount() {

    if (!couponApplied) return 0;

    return Math.round(getSubtotal() * 0.30);

}


function getGrandTotal() {

    return Math.max(
        0,
        getSubtotal() + getDeliveryFee() - getDiscount()
    );

}


/* UPDATE CART DISPLAY */

function updateCart() {

    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>

                <h4>${item.emoji} ${escapeHTML(item.name)}</h4>

                <p>${formatPrice(item.price * item.quantity)}</p>

                <div class="quantity-controls">

                    <button onclick="updateQuantity(${item.id},-1)">−</button>

                    <strong>${item.quantity}</strong>

                    <button onclick="updateQuantity(${item.id},1)">+</button>

                </div>

            </div>

            <button class="remove-btn"
                onclick="removeFromCart(${item.id})">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;

        container.appendChild(div);

    });


    if (cart.length === 0) {

        container.innerHTML = `
            <p class="empty-cart">
                🛒 Your cart is empty.
            </p>
        `;

        couponApplied = false;

    }


    document.getElementById("cartCount").textContent = count;

    document.getElementById("subtotal").textContent =
        formatPrice(getSubtotal());

    document.getElementById("deliveryFee").textContent =
        formatPrice(getDeliveryFee());

    document.getElementById("discount").textContent =
        formatPrice(getDiscount());

    document.getElementById("cartTotal").textContent =
        formatPrice(getGrandTotal());

    document.getElementById("paymentTotal").textContent =
        formatPrice(getGrandTotal());

    document.getElementById("payAmount").textContent =
        formatPrice(getGrandTotal());

}


/* CART SIDEBAR */

function openCart() {

    document.getElementById("cartSidebar").classList.add("active");

    document.getElementById("cartOverlay").classList.add("active");

}


function closeCart() {

    document.getElementById("cartSidebar").classList.remove("active");

    document.getElementById("cartOverlay").classList.remove("active");

}


/* =================================
   COUPON
================================= */

function applyCoupon() {

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;

    }

    const code = document
        .getElementById("couponInput")
        .value.trim().toUpperCase();

    if (code === "FOODIE30") {

        if (couponApplied) {

            showToast("Coupon already applied");

            return;

        }

        couponApplied = true;

        updateCart();

        showToast("30% discount applied! 🎉");

    } else {

        showToast("Invalid coupon code");

    }

}


function copyCoupon() {

    navigator.clipboard.writeText("FOODIE30")
        .then(() => showToast("Coupon copied!"))
        .catch(() => showToast("Coupon code: FOODIE30"));

}


/* =================================
   CHECKOUT
================================= */

function openPayment() {

    if (cart.length === 0) {

        showToast("Please add food to your cart");

        return;

    }

    closeCart();

    updateCart();

    document.getElementById("paymentModal").classList.add("active");

}


function closePayment() {

    document.getElementById("paymentModal").classList.remove("active");

}


/* =================================
   PAYMENT METHOD
================================= */

function selectPayment(type, element) {

    selectedPayment = type;

    document.querySelectorAll(".payment-option")
        .forEach(option => option.classList.remove("active"));

    element.classList.add("active");

    ["upi", "card", "cash"].forEach(method => {

        document.getElementById(method + "Details")
            .classList.toggle("hidden", method !== type);

    });

}


/* =================================
   VALIDATION
================================= */

function validateCheckout() {

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const address = document.getElementById("customerAddress").value.trim();


    if (name.length < 3) {

        showToast("Enter a valid full name");

        return false;

    }


    if (!/^[6-9]\d{9}$/.test(phone)) {

        showToast("Enter a valid 10-digit mobile number");

        return false;

    }


    if (address.length < 10) {

        showToast("Please enter your complete delivery address");

        return false;

    }


    if (selectedPayment === "upi") {

        const upi = document.getElementById("upiId").value.trim();

        if (!/^[\w.-]+@[\w.-]+$/.test(upi)) {

            showToast("Enter a valid UPI ID");

            return false;

        }

    }


    if (selectedPayment === "card") {

        const card = document.getElementById("cardNumber")
            .value.replace(/\s/g, "");

        const expiry = document.getElementById("expiry").value;

        const cvv = document.getElementById("cvv").value;


        if (!/^\d{16}$/.test(card)) {

            showToast("Enter a valid 16-digit demo card number");

            return false;

        }


        const match = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);

        if (!match) {

            showToast("Enter expiry in MM/YY format");

            return false;

        }

        const month = Number(match[1]);

        const year = 2000 + Number(match[2]);

        const now = new Date();

        if (year < now.getFullYear() ||
            (year === now.getFullYear() && month < now.getMonth() + 1)) {

            showToast("Card expiry date has passed");

            return false;

        }


        if (!/^\d{3}$/.test(cvv)) {

            showToast("Enter a valid 3-digit CVV");

            return false;

        }

    }

    return true;

}


/* =================================
   COMPLETE PAYMENT / PLACE ORDER
================================= */

function completePayment() {

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;

    }

    if (!validateCheckout()) return;


    const orderId = "FD" + Date.now().toString().slice(-9);

    const paymentStatus =
        selectedPayment === "cash" ? "Pending (COD)" : "Demo Paid";

    const order = {

        id: orderId,

        items: cart.map(item => ({ ...item })),

        subtotal: getSubtotal(),

        delivery: getDeliveryFee(),

        discount: getDiscount(),

        total: getGrandTotal(),

        paymentMethod: selectedPayment.toUpperCase(),

        paymentStatus: paymentStatus,

        customer: document.getElementById("customerName").value.trim(),

        phone: document.getElementById("customerPhone").value.trim(),

        address: document.getElementById("customerAddress").value.trim(),

        status: "Order Confirmed",

        date: new Date().toLocaleString()

    };


    orders.unshift(order);

    saveStorage("foodieOrders", orders);


    currentOrderId = orderId;

    cart = [];

    couponApplied = false;

    saveStorage("foodieCart", cart);

    updateCart();

    closePayment();


    document.getElementById("successMessage").textContent =
        selectedPayment === "cash"
        ? "Your order is confirmed. Please pay on delivery."
        : "Your demo payment was successful.";


    document.getElementById("successOrderId").textContent =
        "Order ID: " + orderId;


    document.getElementById("successModal").classList.add("active");

}


/* =================================
   SUCCESS
================================= */

function closeSuccess() {

    document.getElementById("successModal").classList.remove("active");

}


/* =================================
   ORDER HISTORY
================================= */

function showOrders() {

    const container = document.getElementById("ordersList");

    container.innerHTML = "";

    if (orders.length === 0) {

        container.innerHTML = `
            <p class="empty-cart">No orders placed yet.</p>
        `;

    }


    orders.forEach(order => {

        const card = document.createElement("div");

        card.className = "order-card";

        const itemNames = order.items.map(item => {

            return `${escapeHTML(item.name)} × ${item.quantity}`;

        }).join(", ");


        card.innerHTML = `

            <h3>Order #${escapeHTML(order.id)}</h3>

            <p>${itemNames}</p>

            <p>Total: <strong>${formatPrice(order.total)}</strong></p>

            <p>Payment: ${escapeHTML(order.paymentMethod)}</p>

            <p>${escapeHTML(order.date)}</p>

            <span class="order-status">
                ${escapeHTML(order.status)}
            </span>

            <br>

            <button class="track-btn"
                onclick="trackOrder('${escapeHTML(order.id)}')">

                Track Order 🚚

            </button>

        `;

        container.appendChild(card);

    });


    document.getElementById("ordersModal").classList.add("active");

}


function closeOrders() {

    document.getElementById("ordersModal").classList.remove("active");

}


/* =================================
   ORDER TRACKING
================================= */

function trackOrder(id) {

    const order = orders.find(item => item.id === id);

    if (!order) return;

    const stages = [

        "Order Confirmed",

        "Food Preparing",

        "Out for Delivery",

        "Delivered"

    ];

    const currentIndex = stages.indexOf(order.status);

    const nextIndex = Math.min(currentIndex + 1, stages.length - 1);

    order.status = stages[nextIndex];

    saveStorage("foodieOrders", orders);

    showToast("Order status: " + order.status);

    showOrders();

}


/* =================================
   DARK MODE
================================= */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    localStorage.setItem("foodieTheme", dark ? "dark" : "light");

    document.getElementById("themeIcon").className =
        dark ? "fa-solid fa-sun" : "fa-solid fa-moon";

}


function loadTheme() {

    const theme = localStorage.getItem("foodieTheme");

    if (theme === "dark") {

        document.body.classList.add("dark");

        document.getElementById("themeIcon").className =
            "fa-solid fa-sun";

    }

}


/* =================================
   CONTACT FORM
================================= */

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    showToast("Thank you " + name + "! Message received.");

    this.reset();

});


/* =================================
   CARD INPUT FORMATTING
================================= */

document.getElementById("cardNumber")
.addEventListener("input", function() {

    const value = this.value.replace(/\D/g, "").slice(0, 16);

    this.value = value.match(/.{1,4}/g)?.join(" ") || "";

});


document.getElementById("expiry")
.addEventListener("input", function() {

    let value = this.value.replace(/\D/g, "").slice(0, 4);

    if (value.length > 2) {

        value = value.slice(0, 2) + "/" + value.slice(2);

    }

    this.value = value;

});


document.getElementById("customerPhone")
.addEventListener("input", function() {

    this.value = this.value.replace(/\D/g, "").slice(0, 10);

});


/* =================================
   CLOSE MODALS ON BACKGROUND CLICK
================================= */

document.querySelectorAll(".modal-overlay")
.forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            modal.classList.remove("active");

        }

    });

});


/* =================================
   INITIALIZE APPLICATION
================================= */

displayFoods();

updateCart();

loadTheme();