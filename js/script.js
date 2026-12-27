
/* ==========================================
   VITALCARE CLINIC
   MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       01. DARK / LIGHT THEME TOGGLE
    ====================================== */

    const themeToggle = document.getElementById("themeToggle");

    const body = document.body;


    // Load saved theme preference

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem("vitalcare-theme");

    } catch (error) {

        console.warn("Theme storage is unavailable.");

    }


    if (savedTheme === "dark") {

        body.classList.add("dark-mode");

    } else {

        body.classList.remove("dark-mode");

    }


    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        if (body.classList.contains("dark-mode")) {

            icon.classList.remove("fa-moon");

            icon.classList.add("fa-sun");

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to light mode"
            );

        } else {

            icon.classList.remove("fa-sun");

            icon.classList.add("fa-moon");

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to dark mode"
            );

        }

    }


    updateThemeIcon();


    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark-mode");

            const currentTheme =
                body.classList.contains("dark-mode")
                    ? "dark"
                    : "light";

            try {

                localStorage.setItem(
                    "vitalcare-theme",
                    currentTheme
                );

            } catch (error) {

                console.warn("Unable to save theme preference.");

            }

            updateThemeIcon();

        });

    }


    /* ======================================
       02. FAQ ACCORDION
    ====================================== */

    const faqItems = document.querySelectorAll(".faq-item");


    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        if (!question) return;

        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", () => {

            const isAlreadyActive =
                item.classList.contains("active");


            // Close all FAQ items

            faqItems.forEach(faq => {

                faq.classList.remove("active");

                const faqQuestion = faq.querySelector(
                    ".faq-question"
                );

                if (faqQuestion) {

                    faqQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });


            // Open selected FAQ

            if (!isAlreadyActive) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* ======================================
       03. AUTOMATIC FOOTER YEAR
    ====================================== */

    const currentYear = new Date().getFullYear();

    const yearElements = document.querySelectorAll(
        "#currentYear, .current-year"
    );


    yearElements.forEach(element => {

        element.textContent = currentYear;

    });


    /* ======================================
       04. PHONE NUMBER INPUT
    ====================================== */

    const phoneInput = document.getElementById("patientPhone");


    if (phoneInput) {

        phoneInput.addEventListener("input", () => {

            phoneInput.value = phoneInput.value
                .replace(/\D/g, "")
                .slice(0, 10);

        });

    }


    /* ======================================
       05. PREVENT EMPTY ANCHOR JUMPS
    ====================================== */

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

        });

    });


    /* ======================================
       06. CONTACT EMAIL LINK
    ====================================== */

    const emailLinks = document.querySelectorAll(
        'a[href^="mailto:"]'
    );

    emailLinks.forEach(link => {

        link.setAttribute("aria-label", "Send us an email");

    });


    /* ======================================
       07. ACCESSIBILITY ENHANCEMENTS
    ====================================== */

    const interactiveElements = document.querySelectorAll(
        "button, a, input, select, textarea"
    );


    interactiveElements.forEach(element => {

        if (!element.hasAttribute("tabindex")) {

            element.setAttribute("tabindex", "0");

        }

    });


    /* ======================================
       08. INITIALIZATION
    ====================================== */

    console.log("VITALCARE Main Script Initialized");

});
