# Rohit Elamurugan - Portfolio

A responsive personal portfolio website presenting Rohit Elamurugan's background in embedded systems, firmware development, RTL design, and VLSI. It brings together education, professional experience, engineering projects, filed patents, achievements, and technical skills in a single-page layout.

## Website overview

The page is organized into these sections:

- **Hero:** Introduces Rohit as an Embedded Systems & Firmware Engineer.
- **Education:** Shows academic history, qualifications, dates, and highlights.
- **Experience:** Describes training roles and selected engineering work.
- **Projects:** Presents project summaries, implementation details, results, and optional repository links, with a **Show More / Show Less** toggle on desktop and horizontal swipe cards on mobile.
- **Publications & Patents:** Highlights filed Indian patents and research publications with application numbers and status badges.
- **Achievements & Leadership:** Showcases competitive programming leadership, national hackathons, robotics competitions, and academic awards.
- **Skills:** Groups technical skills into a 2×3 category grid on desktop and horizontally scrollable cards on mobile.
- **Footer:** Provides email, GitHub, and LinkedIn links.

The navigation bar links to each section. On smaller screens, Bootstrap's collapsible navigation is used.

## Technology

- HTML5 for page structure and Open Graph metadata
- CSS3 for custom styling, glassmorphism navbar, responsive grids, and mobile horizontal scroll snap
- Modular Vanilla JavaScript (ES Modules) for parallel JSON loading, DOM rendering, and UI interactions
- Bootstrap 5.3 for layout utilities and responsive navigation
- Font Awesome for footer icons
- Google Fonts (Inter) for typography

Bootstrap, Font Awesome, and the Inter font are loaded from external CDNs.

## Project structure

```text
.
├── index.html           # Page structure and navigation
├── style.css            # Theme, responsive grids, and mobile scroll styling
├── README.md            # Project documentation
├── data/
│   ├── education.json       # Education entries
│   ├── experience.json      # Experience entries
│   ├── projects.json        # Project descriptions, images, and optional links
│   ├── publications.json    # Filed patents and research publications
│   ├── achievements.json    # Leadership roles, competitions, and awards
│   └── skills.json          # Skills grouped by category
├── js/
│   ├── main.js              # Entry point coordinating data loading and UI init
│   ├── api.js               # JSON fetch helper reading from data/
│   ├── renderers.js         # HTML template builders for all sections
│   └── ui.js                # Navbar toggler, smooth scroll, and Show More/Less toggle
└── images/
    ├── background.jpg
    ├── Favicon/
    └── <project title>/     # Images used by each project
```

## Portfolio data

The website loads its content asynchronously from JSON files inside the `data/` directory when the page loads:

- `data/education.json` contains an `institution`, `degree`, `duration`, and `details` list for each entry.
- `data/experience.json` contains a `company`, `role`, `duration`, and `points` list for each entry.
- `data/projects.json` contains each project's `title`, three `images` filenames, `what`, `how`, and `results` arrays, and an optional `link`.
- `data/publications.json` contains a `title`, `venue` (e.g., patent application number or journal/conference), `status`, and `details` list.
- `data/achievements.json` contains a `title`, `organization`, `date`, and `details` list.
- `data/skills.json` contains skill `category` names and their associated `skills` arrays.

Project images are resolved from `images/<project title>/<image filename>`. Keep each project image folder name identical to its `title` in `data/projects.json`. The page uses the first three image filenames for the "What?", "How?", and "Results" panels.

## Run locally

Because the page loads JSON data using `fetch` and ES Modules (`type="module"`), open it through a local web server rather than directly as a `file://` URL.

For example, with Python installed, run this from the project directory:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in a browser. Alternatively, use a local static-server extension such as Live Server in Visual Studio Code.

## Updating the site

- Edit the relevant JSON file inside `data/` to update education, experience, projects, publications, achievements, or skills.
- Add project images under `images/<project title>/` and list their filenames in `data/projects.json`.
- Update the page title, hero text, navigation, or contact links in `index.html`.
- Adjust visual styling and responsive behavior in `style.css`.
- Update section templates in `js/renderers.js`, fetch logic in `js/api.js`, or interactive behavior in `js/ui.js`.

Keep JSON syntax valid when editing the data files. For a new project, provide the fields expected by the renderer: `title`, three `images`, and `what`, `how`, and `results` arrays (plus `link` if applicable).

## Deployment

This is a static website and does not require a backend or build step. Deploy the site files to any static web host (such as GitHub Pages), preserving the directory structure so the `data/`, `js/`, styles, and `images/` folders remain at their expected paths.

## License

No license is specified in this repository.