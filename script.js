
const products = [
    {
        id: 1,
        name: "Beautiful Pink Dress",
        price: 799,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 2,
        name: "Stylish Shoes",
        price: 1299,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 3,
        name: "Fashion Handbag",
        price: 999,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 4,
        name: "Beautiful Jewellery",
        price: 499,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 5,
        name: "Beauty Makeup Kit",
        price: 599,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    },
    {
        id: 6,
        name: "Casual Fashion Top",
        price: 699,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500"
    }
];

let cart = [];
let wishlist = [];

// DISPLAY PRODUCTS

function displayProducts(items = products) {

    const container =
        document.getElementById("productContainer");

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        img.onerror = () => {
            img.style.display = "none";
        };

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = "₹" + product.price;

        const addButton = document.createElement("button");
        addButton.textContent = "Add to Cart";
        addButton.onclick = () => addToCart(product.id);

        const wishButton = document.createElement("button");
        wishButton.textContent = "❤️ Wishlist";
        wishButton.onclick = () => addToWishlist(product.id);

        card.append(img, name, category, price,
                    addButton, wishButton);

        container.appendChild(card);
    });
}

// ADD TO CART

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();

    alert(product.name + " added to cart!");
}

// UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;
}

// SHOW CART

function showCart() {

    document.getElementById("cartModal")
        .style.display = "block";

    displayCart();
}

function closeCart() {

    document.getElementById("cartModal")
        .style.display = "none";
}

// DISPLAY CART ITEMS

function displayCart() {

    const container =
        document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const details = document.createElement("span");

        details.textContent =
            item.name + " × " + item.quantity +
            " - ₹" + (item.price * item.quantity);

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = () => removeFromCart(item.id);

        div.append(details, removeButton);

        container.appendChild(div);
    });

    if (cart.length === 0) {
        container.textContent = "Your cart is empty!";
    }

    document.getElementById("cartTotal")
        .textContent = "Total: ₹" + total;
}

// REMOVE FROM CART

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCartCount();

    displayCart();
}

// WISHLIST

function addToWishlist(id) {

    if (!wishlist.includes(id)) {

        wishlist.push(id);

        alert("Added to wishlist ❤️");

    } else {

        alert("Already in your wishlist!");
    }
}

function showWishlist() {

    const names = wishlist.map(id => {
        const product = products.find(p => p.id === id);
        return product.name;
    });

    alert(
        names.length
        ? "Your Wishlist:\n" + names.join("\n")
        : "Your wishlist is empty!"
    );
}

// SEARCH PRODUCTS

function searchProducts() {

    const value = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

// CATEGORY FILTER

function filterCategory(category) {

    const filtered = products.filter(
        product => product.category === category
    );

    displayProducts(filtered);

    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
}

// CHECKOUT

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Thank you for shopping at aishwarya's Shop! ❤️\n\n" +
        "Your cart is ready for checkout.\n" +
        "Payment and order processing need to be connected."
    );
}

// CLOSE MODAL WHEN CLICKING OUTSIDE

window.onclick = function(event) {

    const modal = document.getElementById("cartModal");

    if (event.target === modal) {
        closeCart();
    }
};

// LOAD PRODUCTS

displayProducts();
