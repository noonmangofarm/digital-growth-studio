
/* =========================================
   DIGITAL GROWTH STUDIO
   JavaScript Functionality
   ========================================= */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open and close mobile menu
if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close menu after clicking a navigation link
    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// 2. CURRENT YEAR IN FOOTER

const footer = document.querySelector(".footer");

if (footer) {

    const copyright = footer.querySelector("p");

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Digital Growth Studio. Built for a smarter digital future.`;

    }

}


// 3. BUTTON INTERACTION FEEDBACK

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transition = "0.3s ease";

    });

});


// 4. CONSOLE MESSAGE

console.log(
    "Digital Growth Studio website loaded successfully."
);



/* =========================================
   CUSTOMER INQUIRY SYSTEM
   ========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const country = document.getElementById("customerCountry").value;

        const service = document.getElementById("customerService").value;

        const budget = document.getElementById("customerBudget").value;

        const message = document.getElementById("customerMessage").value.trim();

        const whatsappMessage =
            `NEW PROJECT INQUIRY
Digital Growth Studio

Customer Name: ${name}
Business Email: ${email}
Country: ${country}
Service Required: ${service}
Project Budget: ${budget}

Project Details:
${message}

Thank you for contacting us!`;

        const whatsappNumber = "923267325121";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Reuse the same named WhatsApp tab where possible
        const whatsappWindow = window.open(
            whatsappURL,
            "whatsappChat"
        );

        if (!whatsappWindow) {
            alert("Please allow pop-ups for this website to open WhatsApp.");
        }

    });

}
