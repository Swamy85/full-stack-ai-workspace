// Load existing cart from localStorage
// If nothing exists, start with an empty array.
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Add a product to the cart
function addProduct(name, price) {

    // Create a product object
    const product = {
        name: name,
        price: price
    };

    // Add product to array
    cart.push(product);

    // Convert array to JSON string and save it
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update the displayed cart
    displayCart();
}


// Display all products
function displayCart() {

    const cartList = document.getElementById("cartList");
    const totalElement = document.getElementById("total");

    // Clear old list
    cartList.innerHTML = "";

    let total = 0;

    // Display every product
    cart.forEach((product) => {

        const li = document.createElement("li");

        li.textContent =
            `${product.name} - ₹${product.price}`;

        cartList.appendChild(li);

        // Calculate total
        total += product.price;
    });

    // Display total price
    totalElement.textContent = `Total: ₹${total}`;
}


// Remove everything from cart
function clearCart() {

    // Empty the array
    cart = [];

    // Remove cart from localStorage
    localStorage.removeItem("cart");

    // Update the screen
    displayCart();
}


// Display saved cart when page loads
displayCart();