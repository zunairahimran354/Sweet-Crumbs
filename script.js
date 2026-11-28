
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });

    total += price;

    document.getElementById("cart-count").innerText =
        "Items: " + cart.length;

    document.getElementById("cart-total").innerText =
        "Total: Rs. " + total;

    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(function(item) {
        let p = document.createElement("p");

        p.innerText = item.name + " - Rs. " + item.price;

        cartItems.appendChild(p);
    });
}
