document.addEventListener("DOMContentLoaded", () => {

    const cartIcon = document.querySelector("#cart-icon");
    const cart = document.querySelector(".cart");
    const cartClose = document.querySelector("#cart-close");
    const cartContent = document.querySelector(".cart-content");
    const totalPrice = document.querySelector(".total-price");
    const messageBox = document.querySelector("#cart-message");
    const buyNowBtn = document.querySelector("#buy-now");



    cartIcon.addEventListener("click", (e) => {
        e.preventDefault();
        cart.classList.add("active");
    });

    cartClose.addEventListener("click", () => {
        cart.classList.remove("active");
    });

    document.querySelectorAll(".cart-btn").forEach(btn => {
        btn.addEventListener("click", addToCart);
    });

    function addToCart(e) {
        const box = e.target.closest(".box");
        const title = box.querySelector("h3").innerText;
        const price = box.querySelector(".price").innerText.replace("$", "");
        const img = box.querySelector("img").src;
        showMessage("Added to cart successfully ✅");


        const item = document.createElement("div");
        item.classList.add("cart-box");
        item.innerHTML = `
            <img src="${img}">
            <div class="cart-detail">
                <h2 class="cart-product-title">${title}</h2>
                <span class="cart-price">$${price}</span>
                <div class="cart-quantity">
                    <button class="decrement">-</button>
                    <span class="number">1</span>
                    <button class="increment">+</button>
                </div>
            </div>
            <i class="fa-regular fa-trash-can cart-remove"></i>
        `;

        cartContent.appendChild(item);

        item.querySelector(".increment").onclick = () => changeQty(item, 1);
        item.querySelector(".decrement").onclick = () => changeQty(item, -1);
        item.querySelector(".cart-remove").onclick = () => {
            item.remove();
            updateTotal();
        };

        updateTotal();
    }

    function changeQty(item, change) {
        const qty = item.querySelector(".number");
        let value = parseInt(qty.innerText) + change;
        if (value < 1) value = 1;
        qty.innerText = value;
        updateTotal();
    }

    function updateTotal() {
        let total = 0;
        document.querySelectorAll(".cart-box").forEach(item => {
            const price = parseFloat(item.querySelector(".cart-price").innerText.replace("$", ""));
            const qty = parseInt(item.querySelector(".number").innerText);
            total += price * qty;
        });
        totalPrice.innerText = "$" + total.toFixed(2);
    }
    
    function showMessage(text) {
    messageBox.innerText = text;
    messageBox.style.display = "block";

    setTimeout(() => {
        messageBox.style.display = "none";
    }, 2000);
}

   buyNowBtn.addEventListener("click", () => {

    if (cartContent.children.length === 0) {
        showMessage("🛒 Cart is empty!");
        return;
    }

    showMessage("🎉 Purchase successful!");

    // Clear cart
    cartContent.innerHTML = "";
    updateTotal();

});




});


