
// =====================================
// AZZAHRA'S CAKE & COOKIES
// =====================================


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("mainNav");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("open");

        menuToggle.textContent = isOpen ? "×" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll("#mainNav a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("open");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// =====================================
// PRODUCT SEARCH & CATEGORY FILTER
// =====================================

const searchInput = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".product-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCount = document.getElementById("productCount");
const emptyState = document.getElementById("emptyState");

let selectedCategory = "all";

function filterProducts() {

    const searchValue = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let visibleProducts = 0;

    productCards.forEach(function (card) {

        const productName = (card.dataset.name || "").toLowerCase();
        const category = (card.dataset.category || "").toLowerCase();

        const matchesSearch = productName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.hidden = false;
            visibleProducts++;

        } else {

            card.hidden = true;

        }

    });

    // UPDATE PRODUCT COUNT
    if (productCount) {
        productCount.textContent =
            visibleProducts + " sweet treats";
    }

    // EMPTY STATE
    if (emptyState) {
        emptyState.hidden = visibleProducts !== 0;
    }

}


// SEARCH EVENT
if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// CATEGORY BUTTON EVENT
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter || "all";

        filterProducts();

    });

});


// =====================================
// NEWSLETTER FORM
// =====================================

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");

if (newsletterForm && emailInput && formMessage) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        formMessage.textContent =
            "Thank you! You're on our sweet list. ♡";

        newsletterForm.reset();

    });

}


// =====================================
// INITIAL DISPLAY
// =====================================

filterProducts();