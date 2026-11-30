
# Rohit Elamurugan - Portfolio

A responsive personal portfolio website presenting Rohit Elamurugan's background in embedded systems, firmware development, RTL design, and VLSI. It brings together education, professional experience, projects, and technical skills in a single-page layout.

## Website overview

The page is organized into these sections:

- **Hero:** Introduces Rohit as an aspiring embedded systems engineer.
- **Education:** Shows academic history, qualifications, dates, and highlights.
- **Experience:** Describes training roles and selected work.
- **Projects:** Presents project summaries, implementation details, results, and available project links.
- **Skills:** Groups technical skills by category.
- **Footer:** Provides email, GitHub, and LinkedIn links.

The navigation bar links to each section. On smaller screens, Bootstrap's collapsible navigation is used. The projects section initially displays within a limited-height area and has a **Show More / Show Less** control.

## Technology

- HTML for page structure
- CSS for styling, layout, and responsive adjustments
- Vanilla JavaScript for loading portfolio data and interactive behavior
- Bootstrap 5.3 for layout utilities and responsive navigation
- Font Awesome for footer icons
- Google Fonts (Inter) for typography

Bootstrap, Font Awesome, and the Inter font are loaded from external CDNs.

## Project structure

```text
.
├── index.html       # Page structure and navigation
├── style.css        # Theme, layout, and responsive styling
├── js/
│   └── main.js      # Data loading and page interactions
├── education.json   # Education entries
├── experience.json  # Experience entries
├── projects.json    # Project descriptions, images, and optional links
├── skills.json      # Skills grouped by category
└── images/
    ├── background.jpg
    ├── Favicon/
    └── <project title>/  # Images used by each project
```

## Portfolio data

The website loads its content from JSON files when the page loads:

- `education.json` contains an institution, degree, duration, and a list of details for each entry.
- `experience.json` contains a company, role, duration, and bullet points for each entry.
- `projects.json` contains each project's title, three image filenames, and lists describing what it is, how it was built, and its results. A `link` is optional.
- `skills.json` contains skill categories and their associated skills.

Project images are resolved from `images/<project title>/<image filename>`. Keep each project image folder name identical to its title in `projects.json`. The page uses the first three image filenames for the "What?", "How?", and "Results" panels.

The current portfolio includes Portable Rehab, two patent-filed systems, Stress Level Detector, Wearable Posture Detector System, and a 2-bit Multiplier. Skills are grouped into Languages, Embedded Systems, Digital Design, Protocols, Tools, and Lab Skills.

## Run locally

Because the page loads JSON data with `fetch`, open it through a local web server rather than directly as a `file://` URL.

For example, with Python installed, run this from the project directory:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in a browser. Alternatively, use a local static-server extension such as Live Server in Visual Studio Code.

## Updating the site

- Edit the relevant JSON file to update education, experience, projects, or skills.
- Add project images under `images/<project title>/` and list their filenames in the corresponding project entry.
- Update the page title, hero text, navigation, or contact links in `index.html`.
- Adjust visual styling and responsive behavior in `style.css`.
- Update data rendering or interactions in `js/main.js`.

Keep JSON syntax valid when editing the data files. For a new project, provide the fields expected by the renderer: `title`, three `images`, and `what`, `how`, and `results` arrays. Add `link` if there is a project page or repository to link to.

## Deployment

This is a static website and does not require a backend or build step. Deploy the site files to any static web host, preserving the directory structure so the JSON files, JavaScript, styles, and images remain at their expected paths.

## License

No license is specified in this repository.
