/**
 * Kinetic Hero Role Typer Effect
 * Customized for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    const typerEl = document.getElementById('hero-role-typer');
    if (!typerEl) return;

    const roles = [
        "Full-Stack Software Engineer",
        "Applied AI & Vision Specialist",
        "Relational Database Architect",
        "Founder @ Coders Era Community",
        "221+ LeetCode Problem Solver"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 70;
    const deleteSpeed = 40;
    const delayBetween = 2000;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typerEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typerEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let currentTimeout = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            currentTimeout = delayBetween;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            currentTimeout = 400;
        }

        setTimeout(typeEffect, currentTimeout);
    }

    typeEffect();
});
