// Sample products data
const products = [
    {id:1, name:"Backpack", price:29.99, rating:4, img:"images/backpack.jpg"},
    {id:2, name:"Shoes", price:49.99, rating:5, img:"images/shoes.jpg"},
    {id:3, name:"Jacket", price:19.99, rating:3, img:"images/jacket.jpg"},
    {id:4, name:"Sunglasses", price:99.99, rating:4, img:"images/sunglasses.jpg"},
    {id:5, name:"Watch", price:59.99, rating:5, img:"images/watch.jpg"},
];

let cart = [];

const productGrid = document.getElementById("product-grid");

function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.className = "product";
        productDiv.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <p class="rating">${'★'.repeat(product.rating)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(productDiv);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeFromCart(${index})">X</button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.innerText = total.toFixed(2);
    cartCount.innerText = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("show");
}

function checkout() {
    alert(`Thank you for your purchase! Total: $${document.getElementById("cart-total").innerText}`);
    cart = [];
    updateCart();
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({behavior: "smooth"});
}

// Initialize
renderProducts();
updateCart();
