
/* =========================================
   KEEM PRO SOLUTION LTD
   WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   GOOGLE APPS SCRIPT EMAIL ENDPOINT
   Replace this URL after deploying the script.
========================================= */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzd07J_nEd9EVfh6U_8a4nZYsBKUDovwqASXUAvGPYyyBlOs06dkOONRbOyCxpMhfE0HQ/exec";


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navItems.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });
}


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const siteHeader = document.querySelector(".site-header");

function updateHeader() {
    if (!siteHeader) return;

    siteHeader.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
} else {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const currentId = entry.target.getAttribute("id");

                navItems.forEach((link) => {
                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);
                });
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}


/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   DEVICE ENQUIRY LINKS
   Clicking a device enquiry fills the
   contact form's service selection.
========================================= */

const deviceLinks = document.querySelectorAll(".device-link");
const serviceSelect = document.getElementById("service");

deviceLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const selectedService = link.dataset.service;

        if (serviceSelect && selectedService) {
            serviceSelect.value = selectedService;
        }
    });
});


/* =========================================
   CONTACT FORM
   Sends the enquiry through Google Apps Script.
========================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showFormMessage(message, type) {
    if (!formStatus) return;

    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
}

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        if (
            GOOGLE_SCRIPT_URL ===
            "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE"
        ) {
            showFormMessage(
                "The contact form is not connected yet. Please complete the Google Apps Script setup.",
                "error"
            );
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formData = new FormData(contactForm);

        const enquiry = {
            name: String(formData.get("name") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            service: String(formData.get("service") || "").trim(),
            message: String(formData.get("message") || "").trim()
        };

        if (
            !enquiry.name ||
            !enquiry.email ||
            !enquiry.service ||
            !enquiry.message
        ) {
            showFormMessage(
                "Please complete all the required fields.",
                "error"
            );
            return;
        }

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending enquiry...";
        }

        showFormMessage("Sending your enquiry. Please wait...", "success");

        try {
           
await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
        "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(enquiry)
});

showFormMessage(
    "Your enquiry has been submitted. If you do not receive a response, please contact us by WhatsApp.",
    "success"
);

contactForm.reset();


        } catch (error) {
            console.error("Contact form error:", error);

            showFormMessage(
                "Sorry, your enquiry could not be sent. Please try again or contact us on WhatsApp.",
                "error"
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
}

/* =========================================
   KEEM PRO CUSTOMER REVIEW SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const REVIEW_SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbyWns1JReethV2foNs4iE6m42j6orYMkrkNwS5HgEIo9UTsLV5-lucHjABgAQiKGzbT/exec";

    const reviewForm = document.getElementById("reviewForm");
    const reviewsContainer =
        document.getElementById("reviewsContainer");

    const reviewStatus =
        document.getElementById("reviewFormStatus");

    const submitButton =
        document.getElementById("reviewSubmitBtn");

    // Stop if the review section is not on this page
    if (!reviewForm || !reviewsContainer) return;


    // =====================================
    // DISPLAY CUSTOMER REVIEWS
    // =====================================

    function displayReviews(reviews) {

        reviewsContainer.innerHTML = "";

        if (!reviews || reviews.length === 0) {
            const message = document.createElement("p");
            message.className = "reviews-loading";
            message.textContent =
                "Be the first to share your experience with KEEM PRO.";

            reviewsContainer.appendChild(message);
            return;
        }

        reviews.forEach(function (review) {

            const card = document.createElement("article");
            card.className = "review-card";

            const stars = document.createElement("div");
            stars.className = "review-stars";
            stars.textContent =
                "★".repeat(Math.max(0, Math.min(5, Number(review.rating)))) +
                "☆".repeat(5 - Math.max(0, Math.min(5, Number(review.rating))));

            const message = document.createElement("p");
            message.textContent = review.review;

            const customerName = document.createElement("h4");
            customerName.textContent = review.name || "Anonymous";

            const service = document.createElement("span");
            service.textContent =
                review.service + (review.date ? " · " + review.date : "");

            card.appendChild(stars);
            card.appendChild(message);
            card.appendChild(customerName);
            card.appendChild(service);

            reviewsContainer.appendChild(card);

        });
    }


    // =====================================
    // LOAD REVIEWS FROM GOOGLE SHEETS
    // =====================================

    function loadReviews() {

        const callbackName =
            "keemProReviews_" + Date.now();

        const script = document.createElement("script");

        window[callbackName] = function (reviews) {

            displayReviews(reviews);

            delete window[callbackName];
            script.remove();

        };

        script.onerror = function () {

            reviewsContainer.textContent =
                "Reviews could not be loaded. Please try again later.";

            delete window[callbackName];
            script.remove();

        };

        script.src =
            REVIEW_SCRIPT_URL +
            "?callback=" + callbackName +
            "&t=" + Date.now();

        document.body.appendChild(script);
    }


    // =====================================
    // SUBMIT CUSTOMER REVIEW
    // =====================================

    reviewForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!reviewForm.reportValidity()) return;

        const honeypot =
            document.getElementById("reviewWebsite");

        if (honeypot && honeypot.value.trim() !== "") {
            return;
        }

        const formData = new FormData(reviewForm);

        const data = new URLSearchParams();

        data.append("service", formData.get("service"));
        data.append("rating", formData.get("rating"));
        data.append("recommend", formData.get("recommend"));
        data.append("name", formData.get("name") || "");
        data.append("review", formData.get("review"));
        data.append("website", honeypot ? honeypot.value : "");

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        reviewStatus.textContent = "";

        try {

            await fetch(REVIEW_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded;charset=UTF-8"
                },
                body: data.toString()
            });

            reviewStatus.textContent =
                "Thank you! Your review has been submitted. It may take a moment to appear.";

            reviewStatus.style.color = "#16803c";

            reviewForm.reset();

            // Refresh reviews after the submission
            setTimeout(loadReviews, 3000);

        } catch (error) {

            reviewStatus.textContent =
                "We couldn't submit your review. Please try again.";

            reviewStatus.style.color = "#d93025";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Review";

        }

    });


    // Load reviews when the page opens
    loadReviews();

});
