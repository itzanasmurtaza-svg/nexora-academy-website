
/* =========================================================
   NEXORA ACADEMY
   Premium JavaScript
   Designed & Developed by Anas Murtaza
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       PRELOADER
    ========================= */

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (preloader) {
                preloader.classList.add("hide");
            }

        }, 900);

    });


    /* =========================
       HEADER SCROLL EFFECT
    ========================= */

    const header = document.querySelector(".header");

    function handleHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleHeader);

    handleHeader();


    /* =========================
       MOBILE MENU
    ========================= */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");

    const navItems =
        document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            menuToggle.classList.toggle("active");

            navLinks.classList.toggle("open");

            document.body.classList.toggle("no-scroll");

        });

    }


    navItems.forEach(link => {

        link.addEventListener("click", () => {

            menuToggle?.classList.remove("active");

            navLinks?.classList.remove("open");

            document.body.classList.remove("no-scroll");

        });

    });


    /* =========================
       ACTIVE NAVIGATION
    ========================= */

    const sections =
        document.querySelectorAll("section[id]");

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (href === `#${currentSection}`) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNav
    );

    updateActiveNav();


    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =========================
       PROGRAM SLIDER
    ========================= */

    const slider =
        document.querySelector(".programs-slider");

    const nextButton =
        document.querySelector(".slider-next");

    const prevButton =
        document.querySelector(".slider-prev");

    if (slider) {

        const getScrollAmount = () => {

            const card =
                slider.querySelector(".course-card");

            if (!card) return 350;

            return card.offsetWidth + 20;

        };


        nextButton?.addEventListener(
            "click",
            () => {

                slider.scrollBy({

                    left:
                        getScrollAmount(),

                    behavior:
                        "smooth"

                });

            }
        );


        prevButton?.addEventListener(
            "click",
            () => {

                slider.scrollBy({

                    left:
                        -getScrollAmount(),

                    behavior:
                        "smooth"

                });

            }
        );


        /* Touch / Mouse Wheel Support */

        slider.addEventListener(
            "wheel",
            event => {

                if (
                    Math.abs(event.deltaY) >
                    Math.abs(event.deltaX)
                ) {

                    event.preventDefault();

                    slider.scrollLeft +=
                        event.deltaY;

                }

            },
            {
                passive: false
            }
        );

    }


    /* =========================
       PROGRAM AUTO SLIDER
    ========================= */

    let autoSlider;

    function startAutoSlider() {

        if (!slider) return;

        autoSlider =
            setInterval(() => {

                const maxScroll =
                    slider.scrollWidth -
                    slider.clientWidth;

                if (
                    slider.scrollLeft >=
                    maxScroll - 10
                ) {

                    slider.scrollTo({

                        left: 0,

                        behavior: "smooth"

                    });

                } else {

                    slider.scrollBy({

                        left:
                            slider.clientWidth *
                            0.8,

                        behavior:
                            "smooth"

                    });

                }

            }, 5000);

    }

    function stopAutoSlider() {

        clearInterval(autoSlider);

    }

    if (slider) {

        startAutoSlider();

        slider.addEventListener(
            "mouseenter",
            stopAutoSlider
        );

        slider.addEventListener(
            "mouseleave",
            startAutoSlider
        );

        slider.addEventListener(
            "touchstart",
            stopAutoSlider,
            { passive: true }
        );

        slider.addEventListener(
            "touchend",
            startAutoSlider,
            { passive: true }
        );

    }


    /* =========================
       LEARNING STEPS
    ========================= */

    const learningSteps =
        document.querySelectorAll(
            ".learning-step"
        );

    learningSteps.forEach(step => {

        step.addEventListener(
            "mouseenter",
            () => {

                learningSteps.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });

                step.classList.add("active");

            }
        );

    });


    /* =========================
       TESTIMONIAL SLIDER
    ========================= */

    const testimonials =
        document.querySelectorAll(
            ".testimonial"
        );

    const testimonialDots =
        document.querySelector(
            ".testimonial-dots"
        );

    const testimonialPrev =
        document.querySelector(
            ".testimonial-prev"
        );

    const testimonialNext =
        document.querySelector(
            ".testimonial-next"
        );

    let currentTestimonial = 0;

    let testimonialInterval;


    function createDots() {

        if (!testimonialDots) return;

        testimonialDots.innerHTML = "";

        testimonials.forEach(
            (_, index) => {

                const dot =
                    document.createElement(
                        "span"
                    );

                if (
                    index ===
                    currentTestimonial
                ) {

                    dot.classList.add(
                        "active"
                    );

                }

                dot.addEventListener(
                    "click",
                    () => {

                        showTestimonial(
                            index
                        );

                        restartTestimonial();

                    }
                );

                testimonialDots.appendChild(
                    dot
                );

            }
        );

    }


    function showTestimonial(index) {

        if (!testimonials.length)
            return;

        currentTestimonial =
            (index +
                testimonials.length) %
            testimonials.length;


        testimonials.forEach(
            (testimonial, i) => {

                testimonial.classList.toggle(
                    "active",
                    i === currentTestimonial
                );

            }
        );


        const dots =
            testimonialDots?.querySelectorAll(
                "span"
            );

        dots?.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentTestimonial
            );

        });

    }


    function nextTestimonial() {

        showTestimonial(
            currentTestimonial + 1
        );

    }


    function previousTestimonial() {

        showTestimonial(
            currentTestimonial - 1
        );

    }


    function startTestimonial() {

        testimonialInterval =
            setInterval(
                nextTestimonial,
                6000
            );

    }


    function stopTestimonial() {

        clearInterval(
            testimonialInterval
        );

    }


    function restartTestimonial() {

        stopTestimonial();

        startTestimonial();

    }


    if (testimonials.length) {

        createDots();

        showTestimonial(0);

        startTestimonial();

        testimonialNext?.addEventListener(
            "click",
            () => {

                nextTestimonial();

                restartTestimonial();

            }
        );


        testimonialPrev?.addEventListener(
            "click",
            () => {

                previousTestimonial();

                restartTestimonial();

            }
        );


        const testimonialSlider =
            document.querySelector(
                ".testimonial-slider"
            );

        testimonialSlider?.addEventListener(
            "mouseenter",
            stopTestimonial
        );

        testimonialSlider?.addEventListener(
            "mouseleave",
            startTestimonial
        );

    }


    /* =========================
       FAQ ACCORDION
    ========================= */

    const faqItems =
        document.querySelectorAll(
            ".faq-item"
        );

    faqItems.forEach(item => {

        const question =
            item.querySelector(
                ".faq-question"
            );

        question?.addEventListener(
            "click",
            () => {

                const wasActive =
                    item.classList.contains(
                        "active"
                    );


                faqItems.forEach(
                    faq => {

                        faq.classList.remove(
                            "active"
                        );

                    }
                );


                if (!wasActive) {

                    item.classList.add(
                        "active"
                    );

                }

            }
        );

    });


    /* =========================
       COUNTER ANIMATION
    ========================= */

    const counters =
        document.querySelectorAll(
            ".counter"
        );

    const counterObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    )
                        return;

                    const counter =
                        entry.target;

                    const target =
                        Number(
                            counter.dataset.target
                        );

                    let current = 0;

                    const duration = 1800;

                    const startTime =
                        performance.now();


                    function updateCounter(
                        currentTime
                    ) {

                        const progress =
                            Math.min(
                                (
                                    currentTime -
                                    startTime
                                ) / duration,
                                1
                            );


                        const eased =
                            1 -
                            Math.pow(
                                1 - progress,
                                3
                            );


                        current =
                            Math.floor(
                                eased *
                                target
                            );


                        counter.textContent =
                            current;


                        if (progress < 1) {

                            requestAnimationFrame(
                                updateCounter
                            );

                        } else {

                            counter.textContent =
                                target;

                        }

                    }


                    requestAnimationFrame(
                        updateCounter
                    );


                    counterObserver.unobserve(
                        counter
                    );

                });

            },
            {
                threshold: .5
            }
        );


    counters.forEach(counter => {

        counterObserver.observe(
            counter
        );

    });


    /* =========================
       TILT EFFECT
       ========================= */

    const tiltCards =
        document.querySelectorAll(
            ".course-card, .mentor-card"
        );


    tiltCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth <
                    850
                )
                    return;


                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateX =
                    (
                        centerY - y
                    ) / 25;


                const rotateY =
                    (
                        x - centerX
                    ) / 25;


                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


    /* =========================
       SMOOTH ANCHOR SCROLL
    ========================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );

                if (
                    !targetId ||
                    targetId === "#"
                )
                    return;


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target)
                    return;


                event.preventDefault();


                const headerHeight =
                    header?.offsetHeight ||
                    0;


                const position =
                    target.offsetTop -
                    headerHeight -
                    15;


                window.scrollTo({

                    top:
                        position,

                    behavior:
                        "smooth"

                });

            }
        );

    });


    /* =========================
       PARALLAX HERO
    ========================= */

    const heroImage =
        document.querySelector(
            ".hero-image-wrapper"
        );


    window.addEventListener(
        "scroll",
        () => {

            if (
                !heroImage ||
                window.innerWidth < 850
            )
                return;


            const scroll =
                window.scrollY;


            heroImage.style.transform =
                `rotate(2deg)
                 translateY(${scroll * .08}px)`;

        },
        {
            passive: true
        }
    );


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm =
        document.querySelector(
            ".contact-form"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const button =
                    contactForm.querySelector(
                        "button[type='submit'], .btn-primary"
                    );


                const originalText =
                    button?.innerHTML ||
                    "Send Message";


                if (button) {

                    button.innerHTML =
                        "Message Sent ✓";

                    button.disabled = true;

                }


                contactForm.reset();


                setTimeout(() => {

                    if (button) {

                        button.innerHTML =
                            originalText;

                        button.disabled =
                            false;

                    }

                }, 3000);

            }
        );

    }


    /* =========================
       BACK TO TOP
    ========================= */

    const backToTop =
        document.querySelector(
            ".back-to-top"
        );


    function handleBackToTop() {

        if (!backToTop)
            return;


        if (window.scrollY > 700) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }


    window.addEventListener(
        "scroll",
        handleBackToTop,
        {
            passive: true
        }
    );


    backToTop?.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );


    /* =========================
       IMAGE LAZY LOADING
    ========================= */

    document
        .querySelectorAll("img")
        .forEach(img => {

            if (!img.hasAttribute("loading")) {

                img.setAttribute(
                    "loading",
                    "lazy"
                );

            }

        });


    /* =========================
       CURSOR GLOW
       ========================= */

    const cursorGlow =
        document.createElement("div");

    cursorGlow.className =
        "cursor-glow";


    if (window.innerWidth > 1000) {

        document.body.appendChild(
            cursorGlow
        );


        const glowStyle =
            document.createElement(
                "style"
            );


        glowStyle.textContent = `

            .cursor-glow {

                position: fixed;

                width: 250px;
                height: 250px;

                border-radius: 50%;

                pointer-events: none;

                z-index: 9998;

                background:
                    radial-gradient(
                        circle,
                        rgba(66,217,255,.06),
                        transparent 65%
                    );

                transform:
                    translate(-50%, -50%);

                transition:
                    left .15s ease,
                    top .15s ease;

            }

        `;


        document.head.appendChild(
            glowStyle
        );


        window.addEventListener(
            "mousemove",
            event => {

                cursorGlow.style.left =
                    event.clientX + "px";

                cursorGlow.style.top =
                    event.clientY + "px";

            },
            {
                passive: true
            }
        );

    }


    /* =========================
       PAGE READY
    ========================= */

    document.body.classList.add(
        "page-ready"
    );


    console.log(
        "%cNEXORA ACADEMY",
        "color:#42d9ff;font-size:24px;font-weight:bold;"
    );

    console.log(
        "%cDesigned & Developed by Anas Murtaza",
        "color:#8a93a4;font-size:12px;"
    );

});

