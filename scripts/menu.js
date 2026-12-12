const searchInput = document.querySelector("#menu-search");
const filterButtons = document.querySelectorAll(".filter-chip");
const foodCards = document.querySelectorAll(".food-card");
let selectedFilter = "Все";
function filterMenu() {
    const searchText = searchInput.value.toLowerCase().trim();
    foodCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const category = card.querySelector("small").textContent;
        const matchesSearch = title.includes(searchText);
        const matchesFilter =
            selectedFilter === "Все" ||
            category.includes(selectedFilter);
        if (matchesSearch && matchesFilter) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}
searchInput.addEventListener("input", filterMenu);
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        selectedFilter = button.dataset.filter;
        filterMenu();
    });
});