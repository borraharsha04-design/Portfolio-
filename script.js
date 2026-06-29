// Mobile Navigation

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// Close menu when a link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// Navbar Shadow on Scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
    } else {
        header.style.boxShadow = "none";
    }

});

// Scroll Reveal Animation

const sections = document.querySelectorAll("section");

const reveal = () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const screen = window.innerHeight - 120;

        if (top < screen) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }

    });

};

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "all .8s ease";
});

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Typing Effect

const roles = [
    "Computer Science Engineering Student",
    "Full Stack Developer",
    "Frontend Developer",
    "Problem Solver"
];

const role = document.querySelector(".hero-content h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    let current = roles[roleIndex];

    if (!deleting) {

        role.textContent = current.substring(0, charIndex++);
    } else {

        role.textContent = current.substring(0, charIndex--);

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === current.length + 1) {

        deleting = true;
        speed = 1500;

    }

    if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex++;

        if (roleIndex >= roles.length)
            roleIndex = 0;

    }

    setTimeout(typingEffect, speed);

}

typingEffect();

// Active Navigation

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        if (scrollY >= top) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// Smooth Floating Image

const image = document.querySelector(".hero-image img");

let angle = 0;

setInterval(() => {

    angle += 0.02;

    image.style.transform = `translateY(${Math.sin(angle) * 10}px)`;

}, 20);

// Button Hover Animation

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});

// Console Message

console.log("Portfolio Loaded Successfully 🚀");