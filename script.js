
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling navigation
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Scroll reveal animation
    const cards = document.querySelectorAll(
        ".tool-card, .project-card, .workflow-card, .contact-card, .upcoming-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });
        }, {
            threshold: 0.15
        });

        cards.forEach(function (card) {
            card.classList.add("reveal");
            observer.observe(card);
        });

    } else {
        cards.forEach(function (card) {
            card.classList.add("show");
        });
    }

});
