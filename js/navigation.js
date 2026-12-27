
/* ==========================================
   VITALCARE CLINIC
   NAVIGATION JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       ELEMENT SELECTORS
    ====================================== */

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.querySelector(".menu-toggle");

    const navLinks = document.querySelectorAll(".nav-link");

    /* ======================================
       MOBILE MENU TOGGLE
    ====================================== */

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navbar.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            document.body.classList.toggle("menu-open", isOpen);

        });

    }


    /* ======================================
       CLOSE MOBILE MENU
    ====================================== */

    function closeMobileMenu() {

        if (!navbar || !menuToggle) return;

        navbar.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        document.body.classList.remove("menu-open");

    }


    /* ======================================
       NAVIGATION LINK CLICK
    ====================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {

                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    history.replaceState(null, "", targetId);

                }

            }

            closeMobileMenu();

        });

    });


    /* ======================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ====================================== */

    document.addEventListener("click", event => {

        if (!navbar || !menuToggle) return;

        const clickedInsideNavbar = navbar.contains(event.target);

        const clickedMenuButton = menuToggle.contains(event.target);

        if (
            navbar.classList.contains("active") &&
            !clickedInsideNavbar &&
            !clickedMenuButton
        ) {

            closeMobileMenu();

        }

    });


    /* ======================================
       ESCAPE KEY CLOSES MENU
    ====================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });


    /* ======================================
       STICKY HEADER ON SCROLL
    ====================================== */

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    /* ======================================
       ACTIVE NAVIGATION LINK
    ====================================== */

    const sections = document.querySelectorAll(
        "section[id]"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop - 180 &&
                window.scrollY < sectionTop + sectionHeight - 100
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("nav-active");

            const linkTarget = link.getAttribute("href");

            if (linkTarget === `#${currentSection}`) {

                link.classList.add("nav-active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    /* ======================================
       SMOOTH SCROLL FOR ANCHOR LINKS
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* ======================================
       PREVENT BODY SCROLL WHEN MENU OPEN
    ====================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            closeMobileMenu();

        }

    });


    console.log("VITALCARE Navigation Initialized");

});
