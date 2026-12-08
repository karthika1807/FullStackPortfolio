
 // ================= SMOOTH SCROLLING =================

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ================= COPYRIGHT YEAR =================

const year = new Date().getFullYear();

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = footer.innerHTML.replace("2026", year);
}

// ================= FETCH PROJECTS FROM BACKEND =================

const projectsContainer = document.getElementById("projects-container");

fetch("http://localhost:3000/api/projects")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        return response.json();
    })
    .then(projects => {

        // Clear loading message
        projectsContainer.innerHTML = "";

        // Create a card for every project
        projects.forEach(project => {

            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const technologies = document.createElement("p");
            technologies.textContent =
                "Technologies: " + project.technologies.join(", ");

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(technologies);

            projectsContainer.appendChild(card);
        });

    })
    .catch(error => {
        projectsContainer.innerHTML =
            "<p>Unable to load projects. Please try again later.</p>";

        console.error("Project loading error:", error);
    });

// ================= CONTACT FORM SUBMISSION =================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function (event) {

    // Prevent page refresh when submitting the form
    event.preventDefault();

    // Get values entered by the visitor
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Show sending status
    formStatus.textContent = "Sending your message...";

    try {

        // Send contact information to backend API
        const response = await fetch("http://localhost:3000/api/contact", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        // Read backend response
        const result = await response.json();

        // Check whether message was saved successfully
        if (response.ok) {

            formStatus.textContent = "Message sent successfully! Thank you for contacting me.";

            // Clear form after successful submission
            contactForm.reset();

        } else {

            formStatus.textContent =
                result.message || "Unable to send your message.";
        }

    } catch (error) {

        formStatus.textContent =
            "Unable to connect to the server. Please try again.";

        console.error("Contact form error:", error);
    }

});

// ================= WELCOME MESSAGE =================

console.log("Welcome to Karthika's Portfolio!");
