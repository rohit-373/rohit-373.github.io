export function renderProjects(projects) {
    const container = document.getElementById("projects-container");
    if (!container) return;

    container.innerHTML = projects.map(project => {
        const folder = project.title;
        const [imgWhat, imgHow, imgResults] = project.images.map(
            img => `images/${folder}/${img}`
        );

        return `
            <div class="col-12 mb-4">
                <div class="card">
                    <div class="project-header d-flex align-items-center gap-3">
                        <h5 class="mb-0">${project.title}</h5>
                        ${project.link ? `
                        <a href="${project.link}" target="_blank" class="btn btn-sm btn-outline-dark">
                            View Project
                        </a>` : ""}
                    </div>
                    <div class="card-body project-grid">
                        <div>
                            <img src="${imgWhat}" class="proj-img" alt="${project.title} overview">
                            <h6>What?</h6>
                            <ul>${project.what.map(i => `<li>${i}</li>`).join("")}</ul>
                        </div>
                        <div>
                            <img src="${imgHow}" class="proj-img" alt="${project.title} implementation">
                            <h6>How?</h6>
                            <ul>${project.how.map(i => `<li>${i}</li>`).join("")}</ul>
                        </div>
                        <div>
                            <img src="${imgResults}" class="proj-img" alt="${project.title} results">
                            <h6>Results</h6>
                            <ul>${project.results.map(i => `<li>${i}</li>`).join("")}</ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

export function renderExperience(experiences) {
    const container = document.getElementById("experience-container");
    if (!container) return;

    container.innerHTML = experiences.map(exp => `
        <div class="experience-card mb-4">
            <div class="experience-top">
                <div>
                    <h4>${exp.company}</h4>
                    <h6>${exp.role}</h6>
                </div>
                <span class="experience-date">${exp.duration}</span>
            </div>
            <ul>${exp.points.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
    `).join("");
}

export function renderEducation(educationData) {
    const container = document.getElementById("education-container");
    if (!container) return;

    container.innerHTML = educationData.map(edu => `
        <div class="education-card mb-4">
            <div class="education-top">
                <div>
                    <h4>${edu.institution}</h4>
                    <h6>${edu.degree}</h6>
                </div>
                <span class="education-date">${edu.duration}</span>
            </div>
            <ul>${edu.details.map(d => `<li>${d}</li>`).join("")}</ul>
        </div>
    `).join("");
}

export function renderPublications(publications) {
    const container = document.getElementById("publications-container");
    if (!container) return;

    container.innerHTML = publications.map(pub => `
        <div class="experience-card mb-4">
            <div class="experience-top">
                <div>
                    <h4>${pub.title}</h4>
                    <h6>${pub.venue}</h6>
                </div>
                <span class="experience-date">${pub.status}</span>
            </div>
            <ul>${pub.details.map(d => `<li>${d}</li>`).join("")}</ul>
        </div>
    `).join("");
}

export function renderAchievements(achievements) {
    const container = document.getElementById("achievements-container");
    if (!container) return;

    container.innerHTML = achievements.map(item => `
        <div class="education-card mb-4">
            <div class="education-top">
                <div>
                    <h4>${item.title}</h4>
                    <h6>${item.organization}</h6>
                </div>
                <span class="education-date">${item.date}</span>
            </div>
            <ul>${item.details.map(d => `<li>${d}</li>`).join("")}</ul>
        </div>
    `).join("");
}

export function renderSkills(skillData) {
    const container = document.getElementById("skills-container");
    if (!container) return;

    container.innerHTML = skillData.map(group => `
        <div class="skills-card">
            <h4>${group.category}</h4>
            <div class="skills-tags">
                ${group.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join("")}
            </div>
        </div>
    `).join("");
}