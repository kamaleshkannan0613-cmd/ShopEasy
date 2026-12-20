// Get cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {
    total += item.price * item.quantity;
});

// Show total amount
document.getElementById("totalAmount").innerHTML =
"Total Amount : ₹" + total.toLocaleString();

// Place Order
document.getElementById("checkoutForm").addEventListener("submit", function(e){

    e.preventDefault();

    if(cart.length === 0){
        alert("Your cart is empty.");
        return;
    }

    // Save order total for success page
    localStorage.setItem("orderTotal", total);

    // Clear cart
    localStorage.removeItem("cart");

    // Go to Success Page
    window.location.href = "success.html";

});