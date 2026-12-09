// Confirm that JavaScript is connected.
console.log("Portfolio JavaScript is working!");

// ---------- Mobile navigation ----------
const menuBtn = document.querySelector("#menuBtn");
const navLinks = document.querySelector("#navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Close the mobile menu after selecting a navigation link.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  });
});

// ---------- Project data ----------
// Add or edit project objects here. The HTML cards are generated automatically.
const projects = [
  {
    title: "Personal Portfolio",
    description: "A personal website introducing me, my skills and my work.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Responsive Landing Page",
    description: "A clean landing page designed to work on different screen sizes.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Calculator",
    description: "A simple calculator project built with JavaScript.",
    tags: ["JavaScript"],
    link: "#"
  },
  {
    title: "To-Do List",
    description: "A task list interface for adding and organising daily tasks.",
    tags: ["JavaScript"],
    link: "#"
  },
  {
    title: "Student Information Page",
    description: "A simple page layout for presenting student information.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Digital Clock",
    description: "A small JavaScript project that displays the current time.",
    tags: ["JavaScript"],
    link: "#"
  }
];

const projectContainer = document.querySelector("#projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

// Create project cards safely using DOM methods and textContent.
function renderProjects(projectList) {
  projectContainer.replaceChildren();

  if (projectList.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No projects found in this category.";
    projectContainer.appendChild(message);
    return;
  }

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tagList = document.createElement("div");
    tagList.className = "project-tags";

    project.tags.forEach((tag) => {
      const tagElement = document.createElement("span");
      tagElement.className = "project-tag";
      tagElement.textContent = tag;
      tagList.appendChild(tagElement);
    });

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.link;
    link.textContent = "View Project";
    if (project.link === "#") {
      link.addEventListener("click", (event) => event.preventDefault());
      link.setAttribute("aria-label", `Link for ${project.title} (not added yet)`);
    }

    card.append(title, description, tagList, link);
    projectContainer.appendChild(card);
  });
}

// Show all projects when the page first loads.
renderProjects(projects);

// ---------- Project filters ----------
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    const filteredProjects =
      selectedFilter === "All"
        ? projects
        : projects.filter((project) =>
            project.tags.includes(selectedFilter)
          );

    renderProjects(filteredProjects);

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
  });
});

// Automatically display the current year in the footer.
document.querySelector("#year").textContent = new Date().getFullYear();
