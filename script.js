const STORAGE_KEY = "noirva_cart_v1";
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const cartLink = document.getElementById("cart-link");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const closeCartBtn = document.getElementById("close-cart");
const clearCartBtn = document.getElementById("clear-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartSummaryEl = document.getElementById("cart-summary");

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
}

function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cartLink) {
        cartLink.textContent = `Cart (${totalCount})`;
    }
    if (cartSummaryEl) {
        cartSummaryEl.textContent = `Total Items: ${totalCount}`;
    }
    if (!cartItemsEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItemsEl.innerHTML = cart
        .map(
            (item, idx) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.size} | ${item.gender}</small>
                </div>
                <div class="cart-controls">
                    <button type="button" onclick="updateQty(${idx}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button type="button" onclick="updateQty(${idx}, 1)">+</button>
                    <button type="button" onclick="removeItem(${idx})">x</button>
                </div>
            </div>
        `
        )
        .join("");
}

window.updateQty = function (index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    renderCart();
};

window.removeItem = function (index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");
        if (!card) return;

        const name = card.dataset.name;
        const size = card.querySelector(".size-select").value;
        const gender = card.querySelector(".gender-select").value;

        const existing = cart.find(
            (item) => item.name === name && item.size === size && item.gender === gender
        );

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, size, gender, qty: 1 });
        }

        saveCart();
        renderCart();
        openCart();
    });
});

if (cartLink && cartDrawer) {
    cartLink.addEventListener("click", (e) => {
        e.preventDefault();
        openCart();
    });
}

if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
        cart = [];
        saveCart();
        renderCart();
    });
}

renderCart();
