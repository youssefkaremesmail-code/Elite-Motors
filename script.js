
// ==========================
// 1. SEARCH FOR CARS
// ==========================

const searchInput = document.getElementById("searchInput");

const carCards = document.querySelectorAll(".car-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        carCards.forEach(function (car) {

            const carName = car.querySelector("h3").textContent.toLowerCase();

            if (carName.includes(searchValue)) {
                car.style.display = "block";
            } else {
                car.style.display = "none";
            }

        });

    });
}


// ==========================
// 2. VIEW CAR DETAILS
// ==========================

const detailButtons = document.querySelectorAll(".car-info button");

detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const car = button.closest(".car-card");

        const name = car.querySelector("h3").textContent;
        const price = car.querySelector("h4").textContent;

        alert("Car: " + name + "\nPrice: " + price);

    });

});


// ==========================
// 3. CONTACT FORM
// ==========================

const contactForm = document.querySelector(".contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Your message has been received!");

        contactForm.reset();

    });

}


// ==========================
// 4. FAVORITES
// ==========================

const favoriteButtons = document.querySelectorAll(".car-info button");

favoriteButtons.forEach(function (button) {

    button.addEventListener("dblclick", function () {

        button.textContent = "Added to Favorites";

        button.style.backgroundColor = "#16A34A";

    });

});
