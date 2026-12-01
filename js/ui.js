export function initUI() {
    initNavbar();
    initProjectsToggle();
    initSmoothScroll();
}

function initNavbar() {
    const toggler = document.querySelector(".custom-toggler");
    const navLinks = document.getElementById("navLinks");
    if (!toggler || !navLinks) return;

    toggler.addEventListener("click", () => {
        toggler.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            toggler.classList.remove("active");
        });
    });
}

function initProjectsToggle() {
    const toggleBtn = document.getElementById("toggleProjects");
    const wrapper = document.getElementById("projects-wrapper");
    if (!toggleBtn || !wrapper) return;

    let expanded = false;

    toggleBtn.addEventListener("click", () => {
        expanded = !expanded;
        wrapper.classList.toggle("expanded", expanded);
        toggleBtn.textContent = expanded ? "Show Less" : "Show More";

        if (!expanded) {
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (!target) return;

            e.preventDefault();
            const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 0;
            const targetY = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;

            smoothScrollTo(targetY, 700);
        });
    });
}

function smoothScrollTo(targetY, duration) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const percent = Math.min((timestamp - startTime) / duration, 1);
        const ease = percent < 0.5
            ? 4 * percent * percent * percent
            : 1 - Math.pow(-2 * percent + 2, 3) / 2;

        window.scrollTo(0, startY + diff * ease);
        if (percent < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}