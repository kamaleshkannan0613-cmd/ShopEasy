// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Select table body and grand total
const cartTable = document.getElementById("cart-items");
const grandTotal = document.getElementById("grand-total");

// Function to display cart
function displayCart() {

    cartTable.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartTable.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center;font-size:20px;padding:20px;">
                Your Cart is Empty
            </td>
        </tr>
        `;

        grandTotal.innerHTML = "₹0";
        return;
    }

    cart.forEach((item, index) => {

        let rowTotal = item.price * item.quantity;
        total += rowTotal;

        cartTable.innerHTML += `

        <tr>

            <td>${item.name}</td>

            <td>
                <img src="${item.image}" width="80">
            </td>

            <td>₹${item.price.toLocaleString()}</td>

            <td>
                <input
                    type="number"
                    min="1"
                    value="${item.quantity}"
                    onchange="updateQuantity(${index}, this.value)">
            </td>

            <td>₹${rowTotal.toLocaleString()}</td>

            <td>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </td>

        </tr>

        `;

    });

    grandTotal.innerHTML = "₹" + total.toLocaleString();

}

// Remove item
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

// Update quantity
function updateQuantity(index, qty){

    cart[index].quantity = parseInt(qty);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

// Load cart
displayCart();