
const products = [
    {
        id: 1,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Beauty Essentials",
        category: "Beauty",
        price: 599,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    },
    {
        id: 4,
        name: "Elegant Watch",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Casual Handbag",
        category: "Fashion",
        price: 999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 6,
        name: "Smart Camera",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
];

let cart = [];
let wishlist = [];
let currentCategory = "All";
let discountRate = 0;

function displayProducts() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = products.filter(product =>
        (currentCategory === "All" ||
         product.category === currentCategory) &&
        product.name.toLowerCase().includes(search)
    );

    document.getElementById("products").innerHTML =
        filtered.map(product => `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <h3>₹${product.price}</h3>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
                <button onclick="toggleWishlist(${product.id})">
                    ♡ Wishlist
                </button>
            </div>
        `).join("") || "<p>No products found.</p>";
}

function filterProducts(category) {
    currentCategory = category;
    displayProducts();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    let total = 0;

    document.getElementById("cart-items").innerHTML =
        cart.map(item => {
            total += item.price * item.quantity;

            return `
                <p>
                    ${item.name} × ${item.quantity}
                    - ₹${item.price * item.quantity}
                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </p>
            `;
        }).join("");

    document.getElementById("count").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("total").innerText = total;
    document.getElementById("final").innerText =
        Math.round(total * (1 - discountRate));
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        alert("Removed from wishlist");
    } else {
        wishlist.push(id);
        alert("Added to wishlist!");
    }
}

function applyCoupon() {
    const code = document.getElementById("coupon").value.trim();
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (code === "SAVE10" && total > 0) {
        discountRate = 0.10;
        document.getElementById("discount").innerText =
            "10% discount applied!";
    } else {
        discountRate = 0;
        document.getElementById("discount").innerText =
            "Invalid coupon or empty cart.";
    }

    updateCart();
}

function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({behavior: "smooth"});
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! Thank you for shopping.");
    cart = [];
    discountRate = 0;
    document.getElementById("coupon").value = "";
    document.getElementById("discount").innerText = "";
    updateCart();
}

displayProducts();
updateCart();
