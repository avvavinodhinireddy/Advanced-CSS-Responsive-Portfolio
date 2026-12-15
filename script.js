
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 2. DARK MODE AND LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

// Check previously selected theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {

    document.documentElement.setAttribute("data-theme", savedTheme);

    themeToggle.textContent =
        savedTheme === "dark" ? "☀️" : "🌙";

}


// Change theme when button is clicked

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem("portfolio-theme", newTheme);

    themeToggle.textContent =
        newTheme === "dark" ? "☀️" : "🌙";

});


// =====================================
// 3. ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("main section");

const navigationLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// =====================================
// 4. CURRENT YEAR IN FOOTER
// =====================================

const footerText = document.querySelector(".footer-content p");

footerText.textContent =
    "© " + new Date().getFullYear() +
    " My Portfolio. All Rights Reserved.";


// =====================================
// 5. BACK TO TOP
// =====================================

const backToTop = document.querySelector(".back-to-top");

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// =====================================
// 6. CONSOLE MESSAGE
// =====================================

console.log("Portfolio Website Loaded Successfully!");

console.log("CSS Grid, Flexbox and Responsive Design are ready!");
