const checkoutForm = document.querySelector("#checkout-form");
const orderModal = document.querySelector("#order-modal");
const closeModalButton = document.querySelector("#close-modal");
checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }
    orderModal.hidden = false;
    document.body.style.overflow = "hidden";
});
function closeModal() {
    orderModal.hidden = true;
    document.body.style.overflow = "";
}
closeModalButton.addEventListener("click", closeModal);