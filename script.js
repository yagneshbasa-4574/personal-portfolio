// ===============================
// 1. TYPING ANIMATION
// ===============================

const typingText = document.getElementById("typing-text");

const roles = [
    "AI & ML Enthusiast",
    "Python Developer",
    "Software Developer",
    "Problem Solver"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

    } else {

        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1200;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex++;

        if (roleIndex === roles.length) {
            roleIndex = 0;
        }

    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();


// ===============================
// 2. SCROLL REVEAL ANIMATION
// ===============================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {

    section.classList.add("reveal");

    observer.observe(section);

});


// ===============================
// 3. DYNAMIC COPYRIGHT YEAR
// ===============================

const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Bala Athul Yagnesh. All Rights Reserved.`;