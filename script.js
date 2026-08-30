/* =========================================
   MOBILE MENU
========================================= */

const menuButton =
    document.querySelector(".menu-button");

const mobileMenu =
    document.querySelector(".mobile-menu");

const mobileClose =
    document.querySelector(".mobile-menu-close");

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");


menuButton.addEventListener("click", () => {

    mobileMenu.classList.add("open");

});


mobileClose.addEventListener("click", () => {

    mobileMenu.classList.remove("open");

});


mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("open");

    });

});


/* =========================================
   CONTACT FORM
========================================= */

const form =
    document.querySelector("#contact-form");


form.addEventListener("submit", (event) => {

    event.preventDefault();

    const button =
        form.querySelector(".submit-button");


    const originalText =
        button.textContent;


    button.textContent =
        "Inquiry Received";


    button.style.background =
        "white";


    button.style.color =
        "black";


    setTimeout(() => {

        button.textContent =
            originalText;

        button.style.background =
            "";

        button.style.color =
            "";

        form.reset();

    }, 3000);

});


/* =========================================
   IMAGE REVEAL
========================================= */

const revealItems =
    document.querySelectorAll(
        ".gallery-item"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealItems.forEach(item => {

    observer.observe(item);

});


/* =========================================
   PARALLAX HERO
========================================= */

const hero =
    document.querySelector(".hero");


window.addEventListener(
    "scroll",
    () => {

        if (
            window.innerWidth > 800
        ) {

            const scroll =
                window.scrollY;

            if (scroll < window.innerHeight) {

                hero.style.backgroundPosition =
                    `center ${50 + scroll * 0.025}%`;

            }

        }

    }
);