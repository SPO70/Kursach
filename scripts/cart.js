const cartItems = document.querySelector(".cart-items");
const summaryLines = document.querySelectorAll(".summary-line");
const promoInput = document.querySelector("#promo-code");
const promoButton = document.querySelector("#apply-promo");
const productsInfo = summaryLines[0];
const discountInfo = summaryLines[1];
const totalInfo = summaryLines[2];
let discountPercent = 0;
function formatPrice(price) {
    return price.toLocaleString("ru-RU", {minimumFractionDigits: 0,
        maximumFractionDigits: 2}) + " ₽";}
function getPrice(card) {
    const priceText = card.querySelector(".cart-row-info small strong").textContent;
    return Number(priceText.replace(/[^\d]/g, ""));
}
function calculateTotal() {
    const rows = document.querySelectorAll(".cart-row");
    let productsCount = 0;
    let totalPrice = 0;
    rows.forEach(row => {
        const price = Number(row.dataset.price);
        const quantity = Number(
            row.querySelector(".quantity strong").textContent
        );
        productsCount += quantity;
        totalPrice += price * quantity;
    });
    const discount = totalPrice * discountPercent / 100;
    const finalPrice = totalPrice - discount;
    productsInfo.querySelector("span").textContent = `Товары (${productsCount})`;
    productsInfo.querySelector("strong").textContent = formatPrice(totalPrice);
    discountInfo.querySelector("span").textContent = `Скидка ${discountPercent}%`;
    discountInfo.querySelector("strong").textContent = "−" + formatPrice(discount);
    totalInfo.querySelector("strong").textContent = formatPrice(finalPrice);
    if (rows.length === 0) {
        cartItems.innerHTML = "<p>Корзина пуста</p>";
    }
}
function updateCart() {
    const rows = document.querySelectorAll(".cart-row");
    rows.forEach(row => {
        row.dataset.price = getPrice(row);
        const quantityBlock = row.querySelector(".quantity");
        const buttons = quantityBlock.querySelectorAll("button");
        const minusButton = buttons[0];
        const plusButton = buttons[1];
        const quantityText = quantityBlock.querySelector("strong");
        plusButton.addEventListener("click", () => {
            let quantity = Number(quantityText.textContent);
            quantity++;
            quantityText.textContent = quantity;
            calculateTotal();
        });
        minusButton.addEventListener("click", () => {
            let quantity = Number(quantityText.textContent);
            if (quantity > 1) {
                quantity--;
                quantityText.textContent = quantity;
            }
            calculateTotal();
        });
        const removeButton = row.querySelector(".remove");
        removeButton.addEventListener("click", () => {
            row.remove();
            calculateTotal();
        });
    });
}
promoButton.addEventListener("click", () => {
    const promoCode = promoInput.value.trim().toUpperCase();
    if (promoCode === "ОШ25") {
        discountPercent = 25;
    } else {
        discountPercent = 0;
    }
    calculateTotal();
});
updateCart();
calculateTotal();
