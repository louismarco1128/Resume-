const texts = [
    "Louis Marco G. Toque",
    "BS Information Technology Student",
    "Web and System Developer"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const element = document.querySelector(".typing");
    const currentText = texts[index];

    if (!isDeleting) {
        element.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    } else {
        element.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        // Pause at the end of typing before deleting
        setTimeout(typeEffect, 2000); 
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index++;

        if (index === texts.length) {
            index = 0;
        }
    }

    // Typing speed is faster than deleting speed
    setTimeout(typeEffect, isDeleting ? 30 : 70); 
}

// Start the typing effect
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});

function scrollProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}