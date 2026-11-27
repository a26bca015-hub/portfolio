// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }

});


// TYPING ANIMATION

const words = [
    "College Student",
    "Web Developer",
    "Python Programmer",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {

    if (reducedMotion) {
        typing.textContent = words[0];
        return;
    }

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// SKILL PROGRESS BAR ANIMATION

const skillsSection = document.getElementById("skills");
const progressBars = document.querySelectorAll(".progress-bar");

function animateSkills() {

    progressBars.forEach(bar => {

        bar.style.width = bar.getAttribute("data-width");

    });

}

if ("IntersectionObserver" in window && !reducedMotion) {

    const skillObserver = new IntersectionObserver(function(entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateSkills();

                skillObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    skillObserver.observe(skillsSection);

} else {

    animateSkills();

}


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please enter your name correctly.";

    }

    else if (!emailPattern.test(email)) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";

    }

    else if (message.length < 10) {

        formMessage.style.color = "red";
        formMessage.textContent = "Message must contain at least 10 characters.";

    }

    else {

        formMessage.style.color = "green";

        formMessage.textContent =
            "Thank you, " + name + "! Your form is valid. This demo does not send emails.";

        contactForm.reset();

    }

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove("active");
    }

});
