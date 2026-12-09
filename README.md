# Responsive Portfolio – Week 2

A beginner-friendly responsive portfolio website built with HTML, CSS and JavaScript.

## Features

- Responsive layout for desktop, tablet and mobile.
- Mobile hamburger navigation menu.
- Project cards generated from a JavaScript array of objects.
- Project filters: All, HTML/CSS and JavaScript.
- Active filter styling and accessible button states.
- Automatically updated footer year.

## Project files

```text
Responsive-Portfolio-Week-2/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run the project

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or open it directly in a browser.
4. Resize the browser to test the responsive layout.
5. Open Developer Tools → Console and check that there are no errors.

## Add a new project

Open `script.js` and add another object inside the `projects` array:

```javascript
{
  title: "My New Project",
  description: "A short description of the project.",
  tags: ["JavaScript"],
  link: "https://example.com"
}
```

Use `HTML/CSS` or `JavaScript` in the `tags` array so the project appears under the matching filter. Replace placeholder `#` links with your actual project URLs.

## Before submitting

- Update the name and email address in `index.html`.
- Replace placeholder project links with real links when available.
- Test the page at 375px width.
- Check the browser console.
- Push the files to your Week 1 GitHub repository.
