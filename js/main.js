let currentIndex = {};

document.addEventListener("DOMContentLoaded", () => {
    loadProjects();
    loadExperience();
    loadEducation();
    loadSkills();
});

/* LOAD PROJECTS */
function loadProjects() {
    fetch('projects.json')
        .then(res => res.json())
        .then(projects => {

            const container = document.getElementById("projects-container");

            projects.forEach(project => {

                // 🔥 convert title → folder name
                const folder = project.title;

                // 🔥 build full image paths
                const imgWhat = `images/${folder}/${project.images[0]}`;
                const imgHow = `images/${folder}/${project.images[1]}`;
                const imgResults = `images/${folder}/${project.images[2]}`;

                container.innerHTML += `
                    <div class="col-12 mb-4">
                        <div class="card">

                            <!-- TITLE -->
                            <div class="project-header d-flex align-items-center gap-3">
                                <h5 class="mb-0">${project.title}</h5>

                                ${project.link ? `
                                <a href="${project.link}" target="_blank" 
                                class="btn btn-sm btn-outline-dark">
                                View Project
                                </a>` : ""}
                            </div>

                            <!-- CONTENT -->
                            <div class="card-body project-grid">

                                <div>
                                    <img src="${imgWhat}" class="proj-img">
                                    <h6>What?</h6>
                                    <ul>${project.what.map(i => `<li>${i}</li>`).join("")}</ul>
                                </div>

                                <div>
                                    <img src="${imgHow}" class="proj-img">
                                    <h6>How?</h6>
                                    <ul>${project.how.map(i => `<li>${i}</li>`).join("")}</ul>
                                </div>

                                <div>
                                    <img src="${imgResults}" class="proj-img">
                                    <h6>Results</h6>
                                    <ul>${project.results.map(i => `<li>${i}</li>`).join("")}</ul>
                                </div>

                            </div>

                        </div>
                    </div>
                `;
            });
        });
}

/* LOAD EXPERIENCE */
function loadExperience() {

    fetch('experience.json')
        .then(res => res.json())
        .then(experiences => {

            const container =
                document.getElementById("experience-container");

            experiences.forEach(exp => {

                container.innerHTML += `
                    <div class="experience-card mb-4">

                        <div class="experience-top">

                            <div>
                                <h4>${exp.company}</h4>
                                <h6>${exp.role}</h6>
                            </div>

                            <span class="experience-date">
                                ${exp.duration}
                            </span>

                        </div>

                        <ul>
                            ${exp.points.map(
                                p => `<li>${p}</li>`
                            ).join("")}
                        </ul>

                    </div>
                `;
            });
        });
}

/* LOAD EDUCATION */
function loadEducation() {

    fetch('education.json')
        .then(res => res.json())
        .then(educationData => {

            const container =
                document.getElementById("education-container");

            educationData.forEach(edu => {

                container.innerHTML += `
                    <div class="education-card mb-4">

                        <div class="education-top">

                            <div>
                                <h4>${edu.institution}</h4>
                                <h6>${edu.degree}</h6>
                            </div>

                            <span class="education-date">
                                ${edu.duration}
                            </span>

                        </div>

                        <ul>
                            ${edu.details.map(
                                d => `<li>${d}</li>`
                            ).join("")}
                        </ul>

                    </div>
                `;
            });
        });
}

/* LOAD SKILLS */
function loadSkills() {

    fetch('skills.json')
        .then(res => res.json())
        .then(skillData => {

            const container =
                document.getElementById("skills-container");

            skillData.forEach(group => {

                container.innerHTML += `
                    <div class="skills-card">

                        <h4>${group.category}</h4>

                        <div class="skills-tags">

                            ${group.skills.map(skill => `
                                <span class="skill-tag">
                                    ${skill}
                                </span>
                            `).join("")}

                        </div>

                    </div>
                `;
            });
        });
}

/* NEXT */
function next(index) {
    const slider = document.getElementById(`slider${index}`);
    const total = slider.children.length;

    currentIndex[index] = (currentIndex[index] + 1) % total;

    slider.style.transform = `translateX(-${currentIndex[index] * 100}%)`;
}

/* PREV */
function prev(index) {
    const slider = document.getElementById(`slider${index}`);
    const total = slider.children.length;

    currentIndex[index] = (currentIndex[index] - 1 + total) % total;

    slider.style.transform = `translateX(-${currentIndex[index] * 100}%)`;
}

/* TOGGLER ANIMATION */
const toggler = document.querySelector(".custom-toggler");
toggler.addEventListener("click", () => {
    toggler.classList.toggle("active");
});

/* CLOSE MENU AFTER CLICK */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById("navLinks").classList.remove("show");
        toggler.classList.remove("active");
    });
});

const toggleBtn = document.getElementById("toggleProjects");
const wrapper = document.getElementById("projects-wrapper");

let expanded = false;

toggleBtn.addEventListener("click", () => {
    expanded = !expanded;

    if (expanded) {
        wrapper.classList.add("expanded");
        toggleBtn.textContent = "Show Less";
    } else {
        wrapper.classList.remove("expanded");
        toggleBtn.textContent = "Show More";

        // scroll back to projects top (nice UX)
        document.getElementById("projects").scrollIntoView({
            behavior: "smooth"
        });
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        const navbarHeight = document.querySelector(".navbar").offsetHeight;

        const targetY = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;

        smoothScrollTo(targetY, 700); // duration in ms
    });
});


function smoothScrollTo(targetY, duration) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const time = timestamp - startTime;

        const percent = Math.min(time / duration, 1);
        const ease = easeInOutCubic(percent);

        window.scrollTo(0, startY + diff * ease);

        if (time < duration) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

function easeInOutCubic(t) {
    return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
}