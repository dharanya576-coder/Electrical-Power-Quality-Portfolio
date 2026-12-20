
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const icon = menuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// Close mobile menu after selecting a section
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");

        const icon = menuBtn.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});

// Reveal animations while scrolling
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});

// Project demo video link
// Replace the URL below with your Google Drive video link.
const projectVideoURL = "https://drive.google.com/file/d/1bCQVR7ac-i79J0-FQNyM8iToFwSkAbtZ/view?usp=sharing";

const demoLink = document.getElementById("demoLink");

demoLink.addEventListener("click", event => {
    if (!projectVideoURL) {
        event.preventDefault();
        alert("Project demo video link will be added before publishing.");
        return;
    }

    demoLink.href = projectVideoURL;
});
