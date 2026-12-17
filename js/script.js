
/* =========================================
   KEEM PRO SOLUTION LTD
   WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   GOOGLE APPS SCRIPT EMAIL ENDPOINT
   Replace this URL after deploying the script.
========================================= */

const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";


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
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                body: JSON.stringify(enquiry)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "We could not send your enquiry."
                );
            }

            showFormMessage(
                "Thank you! Your enquiry has been sent successfully. Our team will get back to you.",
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
