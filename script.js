let count = 0;
let total = 0;

function addToCart(price) {
    count++;
    total += price;
    updateCart();
}

function clearCart() {
    count = 0;
    total = 0;
    updateCart();
}

function updateCart() {
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = total;
}
