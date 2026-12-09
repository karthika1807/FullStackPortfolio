
const API_URL = "https://fullstackportfolio-igb7.onrender.com";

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

// ================= FALLBACK PROJECTS =================

const fallbackProjects = [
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

// ================= DISPLAY PROJECTS =================

const projectsContainer = document.getElementById("projects-container");

function displayProjects(projects) {

    if (!projectsContainer) return;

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

// Fetch projects from MongoDB backend

async function fetchProjects() {

    try {

        const response = await fetch(`${API_URL}/api/projects`);

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const projects = await response.json();

        if (projects.length > 0) {
            displayProjects(projects);
        } else {
            displayProjects(fallbackProjects);
        }

    } catch (error) {

        console.error("Error loading projects:", error);

        // Show fallback projects if backend is unavailable
        displayProjects(fallbackProjects);
    }
}

fetchProjects();

// ================= CONTACT FORM =================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (formStatus) {
            formStatus.textContent = "Sending your message...";
        }

        try {

            const response = await fetch(`${API_URL}/api/contact`, {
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

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message");
            }

            if (formStatus) {
                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";
            }

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            if (formStatus) {
                formStatus.textContent =
                    "Unable to send your message right now. Please try again later or contact me through LinkedIn or email.";
            }
        }
    });
}

// ================= WELCOME MESSAGE =================

console.log("Welcome to Karthika's Portfolio!");
