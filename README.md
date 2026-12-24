# TheTechBoy — AI/ML Portfolio

Complete standalone website source, including seven pages, project showcase, interactive CSS 3D cube, the About portrait, the original logo and downloadable resume.

## Requirements

- Python 3 (for the local static web server only)
- A modern browser
- Optional: VS Code or another editor

No Node.js, npm, pip packages, database, API keys, model weights, or backend framework are required. The animations illustrate the projects; they are not live model inference. External demo, GitHub, and contact links require internet access or the relevant application.

## Run locally (Linux, macOS, Windows)

Extract the ZIP. Open a terminal in the extracted TheTechBoy-Portfolio folder and run:

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

On Windows, if python3 is unavailable, substitute py -3 for python3.

Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C in the terminal to stop. If port 8000 is in use, replace it with 8080 and open http://127.0.0.1:8080/.

On Ubuntu/Zorin, if Python or unzip is missing:

    sudo apt update
    sudo apt install python3 unzip

## Source file map

- dist/index.html — home, interactive cube markup and navigation
- dist/about.html — portrait, biography and facts
- dist/projects.html — project showcase, filters and detail dialog markup
- dist/experience.html — internship and experience details
- dist/skills.html — skill categories
- dist/education.html — education and certificates
- dist/contact.html — contact links
- dist/styles.css — theme, responsive layout, 3D cube styles and portrait styling
- dist/app.js — project data, filtering, details modal, cube interaction, menu and copy-email behavior
- dist/project-art.js — all 11 animated Canvas illustrations
- dist/assets/Abhishek.webp — original uploaded photograph
- dist/assets/thetechboy-logo.webp — supplied brand logo
- dist/assets/Abhishek_Kumar_Resume.pdf — existing public resume
- dist/assets/favicon.svg — legacy unused favicon asset (retained for completeness)

## Editing

Edit the HTML page corresponding to the section you want to change. For the project descriptions, metrics, tags, links, order or category, edit the projects array near the top of app.js. Edit styles.css to change colors; the final :root theme block contains mint, background, and text colors. Edit project-art.js to modify the animated visuals.

To update the portrait, replace assets/Abhishek.webp, maintaining the same name and adjusting width, height and aspect ratio if needed. To update your resume, replace assets/Abhishek_Kumar_Resume.pdf. The site header/logo is intentionally unchanged.

After editing, save and refresh the browser. Use Ctrl+Shift+R if an old cached file appears. The server automatically serves saved files, so no build step is needed.

## Static hosting

Upload the contents of the dist folder to any static site host, preserving the directory hierarchy. Use dist as the publish/output directory if the host offers that setting. No build command or environment variables are required. This ZIP excludes platform-specific hosting identity and Git credentials, so it works as an independent source export.

Existing published website: https://abhishek-kumar-ai-portfolio.feybush512.chatgpt.site
