import { fetchData } from "./api.js";
import {
    renderProjects,
    renderExperience,
    renderEducation,
    renderPublications,
    renderAchievements,
    renderSkills
} from "./renderers.js";
import { initUI } from "./ui.js";

const SECTIONS = {
    projects: renderProjects,
    experience: renderExperience,
    education: renderEducation,
    publications: renderPublications,
    achievements: renderAchievements,
    skills: renderSkills
};

document.addEventListener("DOMContentLoaded", async () => {
    initUI();

    await Promise.all(
        Object.entries(SECTIONS).map(async ([name, render]) => {
            const data = await fetchData(name);
            render(data);
        })
    );
});