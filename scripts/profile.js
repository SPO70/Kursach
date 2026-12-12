const ordersLink = document.getElementById('orders-link');
const profileContent = document.getElementById('profile-content');
ordersLink.addEventListener('click', function (event) {
    event.preventDefault();

    profileContent.innerHTML = `
            <h2>История заказов</h2>

            <div class="success-card">
                <h2>Заказов пока нет</h2>
                <p>Здесь будет отображаться история ваших заказов.</p>
            </div>
        `;
});