
/* ==========================================
   VITALCARE CLINIC
   ANIMATIONS JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       01. PAGE LOADER
    ====================================== */

    const loader = document.querySelector(".loader");

    function hideLoader() {

        if (loader) {

            loader.classList.add("hidden");

            document.body.classList.remove("loading");

        }

    }

    window.addEventListener("load", hideLoader);

    // Fallback in case the load event has already fired.
    if (document.readyState === "complete") {

        hideLoader();

    }


    /* ======================================
       02. SCROLL REVEAL ANIMATIONS
    ====================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .about-visual, " +
        ".service-card, .doctor-card, .testimonial-card, " +
        ".contact-card, .appointment-content, " +
        ".appointment-form-wrapper, .faq-item"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (prefersReducedMotion) {

        revealElements.forEach(element => {

            element.classList.add("active");

        });

    } else {

        revealElements.forEach((element, index) => {

            element.classList.add("reveal");

            if (index % 3 === 1) {

                element.classList.add("reveal-delay-1");

            } else if (index % 3 === 2) {

                element.classList.add("reveal-delay-2");

            }

        });


        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    /* ======================================
       03. ANIMATED COUNTERS
    ====================================== */

    const counters = document.querySelectorAll("[data-count]");


    function animateCounter(counter) {

        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target) || target < 0) return;

        const duration = 1800;

        const startTime = performance.now();

        const suffix = counter.dataset.suffix || "";

        const prefix = counter.dataset.prefix || "";


        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 4);

            const currentValue = Math.floor(
                easedProgress * target
            );

            counter.textContent =
                prefix + currentValue.toLocaleString() + suffix;


            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent =
                    prefix + target.toLocaleString() + suffix;

            }

        }

        requestAnimationFrame(updateCounter);

    }


    if (prefersReducedMotion) {

        counters.forEach(counter => {

            const target = Number(counter.dataset.count);

            const prefix = counter.dataset.prefix || "";

            const suffix = counter.dataset.suffix || "";

            counter.textContent =
                prefix + target.toLocaleString() + suffix;

        });

    } else {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.6
            }
        );


        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    }


    /* ======================================
       04. SCROLL PROGRESS BAR
    ====================================== */

    let progressBar = document.querySelector(
        ".scroll-progress"
    );

    if (!progressBar) {

        progressBar = document.createElement("div");

        progressBar.className = "scroll-progress";

        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: var(--primary);
            z-index: 9999;
            transition: width 0.1s linear;
        `;

        document.body.appendChild(progressBar);

    }


    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;

    }


    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    updateScrollProgress();


    /* ======================================
       05. BACK TO TOP BUTTON
    ====================================== */

    const backToTop = document.getElementById("backToTop");


    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 450) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }


    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: prefersReducedMotion
                    ? "instant"
                    : "smooth"

            });

        });

    }


    /* ======================================
       06. IMAGE LOADING EFFECT
    ====================================== */

    const images = document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener("load", () => {

            image.classList.add("image-loaded");

        });

        image.addEventListener("error", () => {

            image.classList.add("image-error");

        });

        if (image.complete && image.naturalWidth > 0) {

            image.classList.add("image-loaded");

        }

    });


    /* ======================================
       07. BUTTON CLICK ANIMATION
    ====================================== */

    const buttons = document.querySelectorAll(
        ".btn, .nav-appointment"
    );

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            button.classList.add("button-clicked");

            setTimeout(() => {

                button.classList.remove("button-clicked");

            }, 180);

        });

    });


    /* ======================================
       08. INITIALIZATION
    ====================================== */

    console.log("VITALCARE Animations Initialized");

});
