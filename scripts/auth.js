const authTabs = document.querySelectorAll(".auth-tabs .filter-chip");
const authTitle = document.querySelector(".form-card h2");
const authButton = document.querySelector(".form-card .button-block");
const emailField = document.querySelector("#email").parentElement;
const nameField = document.createElement("div");
nameField.className = "field";
nameField.innerHTML = `<label for="auth-name">Ваше имя</label><input type="text" id="auth-name" placeholder="Введите ваше имя">`;
emailField.parentElement.insertBefore(nameField, emailField);
nameField.hidden = true;
const nameInput = document.querySelector("#auth-name");

function showLogin() {
    authTitle.textContent = "С возвращением!";
    authButton.textContent = "Войти";
    nameField.hidden = true;
    nameInput.required = false;
    authTabs[0].classList.add("active");
    authTabs[1].classList.remove("active");
}
function showRegister() {
    authTitle.textContent = "Создание аккаунта";
    authButton.textContent = "Зарегистрироваться";
    nameField.hidden = false;
    nameInput.required = true;
    authTabs[1].classList.add("active");
    authTabs[0].classList.remove("active");
}
authTabs[0].addEventListener("click", showLogin);
authTabs[1].addEventListener("click", showRegister);
showLogin();