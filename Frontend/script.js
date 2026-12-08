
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

// ================= DISPLAY PROJECTS =================

// Projects are displayed directly so GitHub Pages can show them
// without requiring a deployed backend.

const projects = [
    {
        title: "Smart Air Quality Monitoring",
        description: "A smart system that monitors air quality using sensors and explores air quality prediction.",
        technologies: ["Embedded Systems", "Sensors"]
    },
    {
        title: "Smart Home Security Alarm",
        description: "A sensor-based security system designed to detect activity and provide alerts.",
        technologies: ["IoT", "Embedded Systems"]
    },
    {
        title: "Virtual Circuit Simulator",
        description: "A Python-based network simulation project exploring admission control and buffer size for bursty traffic.",
        technologies: ["Python", "Computer Networks"]
    },
    {
        title: "Personal Portfolio Website",
        description: "A full-stack developer portfolio showcasing my skills, projects, and background using a responsive website with a backend and database.",
        technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"]
    }
];

const projectsContainer = document.getElementById("projects-container");

if (projectsContainer) {

    projectsContainer.innerHTML = "";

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
}

// ================= CONTACT FORM =================

// Backend is not hosted online yet.
// Keep the form visible, but don't send requests to localhost.

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (formStatus) {
            formStatus.textContent =
                "Thank you for your interest! Please contact me through my email or LinkedIn.";
        }
    });
}

// ================= WELCOME MESSAGE =================

console.log("Welcome to Karthika's Portfolio!");
