// FAQ

const accordions = document.querySelectorAll(".accordion");

accordions.forEach((item) => {

    item.addEventListener("click", () => {

        item.classList.toggle("active");

        const panel = item.nextElementSibling;

        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});

// Dark Mode

document.addEventListener("click", (e) => {

    if (e.target.closest("#themeToggle")) {

        document.body.classList.toggle("dark");

    }

});