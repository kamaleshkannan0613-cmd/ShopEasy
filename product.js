// ================================
// ShopEasy - Product.js
// ================================

// Select all "Add to Cart" buttons
const buttons = document.querySelectorAll(".card button");

// Add click event to every button
buttons.forEach((button) => {

    button.addEventListener("click", function () {

        // Get the current product card
        const card = button.parentElement;

        // Get product details
        const product = {
            name: card.querySelector("h2").innerText,
            price: parseInt(card.querySelector("h3").innerText.replace(/[₹,]/g, "")),
            image: card.querySelector("img").src,
            quantity: 1
        };

        // Get existing cart
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if product already exists
        const existingProduct = cart.find(item => item.name === product.name);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push(product);
        }

        // Save updated cart
        localStorage.setItem("cart", JSON.stringify(cart));

        // Success message
        alert(product.name + " added to cart successfully!");

    });

});