
const form = document.getElementById("portfolioForm");
const formPage = document.getElementById("formPage");
const portfolioPage = document.getElementById("portfolioPage");
const projectFields = document.getElementById("projectFields");

let projectCount = 0;

/* GET INPUT VALUE */
function getValue(id) {
  return document.getElementById(id).value.trim();
}

/* CREATE PROJECT FORM */
function createProject() {
  projectCount++;

  const card = document.createElement("div");
  card.className = "project-form-card";
  card.dataset.project = projectCount;

  const heading = document.createElement("h3");
  heading.textContent = "Project " + String(projectCount).padStart(2, "0");
  card.appendChild(heading);

  const fields = [
    ["Name", "Project Name", "Enter project name", true],
    ["Description", "Project Description", "Describe your project", true],
    ["Tech", "Technologies Used", "Enter technologies used", true],
    ["Link", "Project Link", "Enter project URL", false]
  ];

  fields.forEach(function (field) {
    const label = document.createElement("label");
    label.textContent = field[1];

    const input = field[0] === "Description"
      ? document.createElement("textarea")
      : document.createElement("input");

    input.id = "project" + projectCount + field[0];
    input.placeholder = field[2];
    input.required = field[3];

    label.htmlFor = input.id;

    card.appendChild(label);
    card.appendChild(input);
  });

  /* REMOVE PROJECT BUTTON */
  if (projectCount > 2) {
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-project";
    removeButton.textContent = "Remove Project";

    removeButton.addEventListener("click", function () {
      card.remove();
    });

    card.appendChild(removeButton);
  }

  projectFields.appendChild(card);
}

/* FIRST TWO PROJECTS */
createProject();
createProject();

/* ADD PROJECT */
document.getElementById("addProject").addEventListener("click", function () {
  createProject();
});

/* ADD TEXT SAFELY */
function setText(id, value) {
  document.getElementById(id).textContent = value;
}

/* CREATE PORTFOLIO PROJECT CARD */
function createPortfolioProject(name, description, technologies, link, number) {
  const card = document.createElement("article");
  card.className = "project-card";

  const projectNumber = document.createElement("p");
  projectNumber.className = "project-number";
  projectNumber.textContent = "PROJECT " + String(number).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = name;

  const details = document.createElement("p");
  details.className = "project-description";
  details.textContent = description;

  const techContainer = document.createElement("div");
  techContainer.className = "project-skills";

  technologies.split(",").forEach(function (tech) {
    if (tech.trim() !== "") {
      const skill = document.createElement("span");
      skill.textContent = tech.trim();
      techContainer.appendChild(skill);
    }
  });

  card.appendChild(projectNumber);
  card.appendChild(title);
  card.appendChild(details);
  card.appendChild(techContainer);

  /* PROJECT LINK */
  if (link !== "") {
    try {
      const url = new URL(link);

      if (url.protocol === "http:" || url.protocol === "https:") {
        const projectLink = document.createElement("a");
        projectLink.className = "project-link";
        projectLink.href = url.href;
        projectLink.target = "_blank";
        projectLink.rel = "noopener noreferrer";
        projectLink.textContent = "View Project ↗";

        card.appendChild(projectLink);
      }
    } catch (error) {
      /* Invalid URL: do not create a link */
    }
  }

  return card;
}

/* GENERATE PORTFOLIO */
form.addEventListener("submit", function (event) {
  event.preventDefault();

  /* PERSONAL DETAILS */
  const name = getValue("fullName");
  const role = getValue("jobRole");
  const location = getValue("location");
  const email = getValue("email");
  const phone = getValue("phone");
  const about = getValue("about");

  setText("brandName", name);
  setText("portfolioName", name);
  setText("portfolioRole", role);
  setText("portfolioLocation", location);
  setText("portfolioAbout", about);
  setText("portfolioFooterName", name);

  /* EDUCATION */
  setText("portfolioDegree", getValue("degree"));
  setText("portfolioCollege", getValue("college"));
  setText("portfolioEducationYear", getValue("educationYear"));
  setText("portfolioScore", getValue("educationScore"));

  /* EXPERIENCE */
  const company = getValue("company");
  const experienceRole = getValue("experienceRole");
  const duration = getValue("experienceDuration");
  const responsibilities = getValue("responsibilities");

  const experienceSection = document.getElementById("portfolioExperienceSection");

  if (company || experienceRole || duration || responsibilities) {
    experienceSection.hidden = false;

    setText("portfolioExperienceRole", experienceRole);
    setText("portfolioCompany", company);
    setText("portfolioExperienceDuration", duration);
    setText("portfolioResponsibilities", responsibilities);
  } else {
    experienceSection.hidden = true;
  }

  /* SKILLS */
  const skillsList = document.getElementById("skillsList");
  skillsList.replaceChildren();

  getValue("skills").split(",").forEach(function (skill) {
    if (skill.trim() !== "") {
      const span = document.createElement("span");
      span.textContent = skill.trim();
      skillsList.appendChild(span);
    }
  });

  /* PROJECTS */
  const portfolioProjects = document.getElementById("portfolioProjects");
  portfolioProjects.replaceChildren();

  const projectCards = projectFields.querySelectorAll(".project-form-card");

  let projectNumber = 0;

  projectCards.forEach(function (project) {
    const id = project.dataset.project;

    const projectName = getValue("project" + id + "Name");
    const description = getValue("project" + id + "Description");
    const technologies = getValue("project" + id + "Tech");
    const link = getValue("project" + id + "Link");

    if (projectName && description && technologies) {
      projectNumber++;

      const projectCard = createPortfolioProject(
        projectName,
        description,
        technologies,
        link,
        projectNumber
      );

      portfolioProjects.appendChild(projectCard);
    }
  });

  /* CONTACT */
  const emailLink = document.getElementById("portfolioContactEmail");
  emailLink.textContent = email;
  emailLink.href = "mailto:" + email;

  setText("portfolioPhone", phone);
  setText("portfolioContactLocation", location);

  /* SOCIAL LINKS */
  const socialLinks = document.getElementById("socialLinks");
  socialLinks.replaceChildren();

  const socialData = [
    ["LinkedIn", getValue("linkedin")],
    ["GitHub", getValue("github")]
  ];

  socialData.forEach(function (social) {
    if (social[1] !== "") {
      try {
        const url = new URL(social[1]);

        if (url.protocol === "http:" || url.protocol === "https:") {
          const link = document.createElement("a");
          link.href = url.href;
          link.textContent = social[0];
          link.target = "_blank";
          link.rel = "noopener noreferrer";

          socialLinks.appendChild(link);
        }
      } catch (error) {
        /* Invalid social URL */
      }
    }
  });

  /* SHOW PORTFOLIO */
  formPage.hidden = true;
  portfolioPage.hidden = false;

  window.scrollTo(0, 0);
});

/* EDIT PORTFOLIO */
document.getElementById("editButton").addEventListener("click", function () {
  portfolioPage.hidden = true;
  formPage.hidden = false;

  window.scrollTo(0, 0);
});
