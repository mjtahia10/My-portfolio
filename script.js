
// ==============================
// 1. MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// ==============================
// 2. SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    observer.observe(element);

});


// ==============================
// 3. BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==============================
// 4. DYNAMIC COPYRIGHT YEAR
// ==============================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();


// ==============================
// 5. ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});


sections.forEach(section => {

    sectionObserver.observe(section);

});
