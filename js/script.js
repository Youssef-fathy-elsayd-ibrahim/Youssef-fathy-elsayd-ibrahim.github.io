(function () {
  "use strict";

  const content = window.PORTFOLIO_CONTENT;
  const languageToggle = document.querySelector("#language-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const themeToggle = document.querySelector("#theme-toggle");
  const portraitButton = document.querySelector(".brand-photo-button");
  const portraitDialog = document.querySelector(".portrait-dialog");
  const portraitClose = document.querySelector(".portrait-close");
  const navigation = document.querySelector("#primary-nav");
  const projectsGrid = document.querySelector("#projects-grid");
  const skillsGrid = document.querySelector("#skills-grid");
  const resume = document.querySelector("#resume");
  let language = "en";
  let theme = localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";

  function renderTheme() {
    const isLight = theme === "light";
    const copy = content[language].theme;
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", isLight ? copy.switchToDark : copy.switchToLight);
    themeToggle.querySelector(".theme-symbol").textContent = isLight ? "☾" : "☼";
    themeToggle.querySelector("[data-theme-label]").textContent = isLight ? copy.dark : copy.light;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#f5f7f2" : "#101714");
  }

  function getValue(object, path) {
    return path.split(".").reduce((value, key) => value && value[key], object);
  }

  function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element && value) element.textContent = value;
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function makeExternalLink(url, label, className, ariaLabel) {
    const link = makeElement("a", className, label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", ariaLabel);
    return link;
  }

  function renderProjects(copy) {
    projectsGrid.replaceChildren();
    const projects = [
      {
        key: "weather",
        repository: "https://github.com/Youssef-fathy-elsayd-ibrahim/Weather_ETL_project",
        category: copy.projects.categoryData,
        status: copy.projects.statusLocal,
        featured: true
      },
      { key: "collector", repository: "https://github.com/Youssef-fathy-elsayd-ibrahim/Egyptian-E-commerce-Product-Intelligence-Collector", category: copy.projects.categoryData, status: copy.projects.statusLocal, featured: false },
        {
        key: "orderTracker",
        repository: "https://github.com/Youssef-fathy-elsayd-ibrahim/order-tracker",
        category: copy.projects.categoryObservability,
        status: copy.projects.statusCourse,
        featured: false
      },
      {
        key: "scoreboard",
        repository: "https://github.com/Youssef-fathy-elsayd-ibrahim/Sports-League-Scoreboard",
        category: copy.projects.categorySoftware,
        status: copy.projects.statusSide,
        featured: false
      }
    ];

    projects.forEach((project, index) => {
      const details = copy.projects[project.key];
      const card = makeElement("article", `project-card${project.featured ? " project-card-featured" : ""}`);
      card.setAttribute("aria-labelledby", `project-title-${project.key}`);

      const cardTop = makeElement("div", "project-card-top");
      const category = makeElement("span", "project-category", project.category);
      const serial = makeElement("span", "project-serial", String(index + 1).padStart(2, "0"));
      cardTop.append(category, serial);

      const title = makeElement("h3", "project-title", details.title);
      title.id = `project-title-${project.key}`;
      const description = makeElement("p", "project-description", details.description);

      let projectVisual;
      if (project.featured) {
        projectVisual = makeElement("aside", "project-visual");
        projectVisual.setAttribute("aria-label", details.workflowTitle);
        projectVisual.append(makeElement("p", "project-visual-title", details.workflowTitle));
        const workflow = makeElement("ol", "workflow-list");
        details.workflow.forEach((step, stepIndex) => {
          const row = makeElement("li", "workflow-step");
          row.append(makeElement("span", "workflow-index", String(stepIndex + 1).padStart(2, "0")));
          row.append(makeElement("span", "workflow-name", step));
          workflow.append(row);
        });
        projectVisual.append(workflow);
      }

      const technologyList = makeElement("ul", "technology-list");
      technologyList.setAttribute("aria-label", `${copy.projects.technologiesLabel}: ${details.title}`);
      details.technologies.forEach((technology) => {
        technologyList.append(makeElement("li", "", technology));
      });

      const evidence = makeElement("div", "project-evidence");
      evidence.append(makeElement("span", "evidence-label", details.demonstrates));
      evidence.append(makeElement("p", "", details.proof));

      const limitation = makeElement("p", "project-limitation", details.limitation);
      const cardBottom = makeElement("div", "project-card-bottom");
      cardBottom.append(makeElement("span", "project-status", project.status));
      cardBottom.append(makeExternalLink(
        project.repository,
        copy.projects.repository,
        "project-link",
        `${copy.projects.projectLink}: ${details.title}`
      ));

      card.append(cardTop, title, description);
      if (projectVisual) card.append(projectVisual);
      card.append(technologyList, evidence, limitation, cardBottom);
      projectsGrid.append(card);
    });
  }

  function renderSkills(copy) {
    skillsGrid.replaceChildren();
    copy.skills.groups.forEach((group, index) => {
      const card = makeElement("article", "skill-group");
      const heading = makeElement("div", "skill-group-heading");
      heading.append(makeElement("span", "skill-index", String(index + 1).padStart(2, "0")));
      heading.append(makeElement("h3", "", group.title));
      card.append(heading, makeElement("p", "skill-level", group.level));

      const chips = makeElement("ul", "skill-list");
      chips.setAttribute("aria-label", group.title);
      group.items.forEach((item) => {
        const chip = makeElement("li", "skill-chip");
        chip.append(makeElement("span", "", item.name));
        chip.append(makeElement("small", "", copy.skills.levelNames[item.level]));
        chips.append(chip);
      });
      card.append(chips);
      skillsGrid.append(card);
    });
    setText(".skills-note", copy.skills.note);
  }

  function renderResume(copy) {
    resume.replaceChildren();
    const cv = copy.resume;
    resume.setAttribute("lang", language);
    resume.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
    resume.setAttribute("aria-label", cv.label);

    const header = makeElement("header", "resume-header");
    header.append(makeElement("p", "resume-label", cv.label));
    header.append(makeElement("h1", "", cv.name));
    header.append(makeElement("p", "resume-headline", cv.headline));
    header.append(makeElement("p", "resume-summary", cv.summary));
    header.append(makeElement("p", "resume-contact", cv.location));
    const resumeLinks = makeElement("p", "resume-contact resume-links");
    resumeLinks.append(makeExternalLink(
      "https://github.com/Youssef-fathy-elsayd-ibrahim",
      "GitHub",
      "",
      "GitHub profile"
    ));
    resumeLinks.append(document.createTextNode(" · "));
    resumeLinks.append(makeExternalLink(
      "https://www.linkedin.com/in/youssef-fathy-elsayed-278247202/",
      "LinkedIn",
      "",
      "LinkedIn profile"
    ));
    header.append(resumeLinks);

    const education = makeElement("section", "resume-section");
    education.append(makeElement("h2", "", cv.educationTitle));
    education.append(makeElement("p", "resume-strong", cv.degree));
    education.append(makeElement("p", "", cv.educationMeta));
    education.append(makeElement("p", "", cv.educationExtra));

    const projects = makeElement("section", "resume-section");
    projects.append(makeElement("h2", "", cv.projectsTitle));
    [
      [cv.projectOneTitle, cv.projectOne],
      [cv.projectTwoTitle, cv.projectTwo],
      [cv.projectThreeTitle, cv.projectThree]
    ].forEach(([title, description]) => {
      const item = makeElement("article", "resume-project");
      item.append(makeElement("h3", "", title));
      item.append(makeElement("p", "", description));
      projects.append(item);
    });

    const skills = makeElement("section", "resume-section");
    skills.append(makeElement("h2", "", cv.skillsTitle));
    skills.append(makeElement("p", "", cv.skills));

    const languages = makeElement("section", "resume-section");
    languages.append(makeElement("h2", "", cv.languagesTitle));
    languages.append(makeElement("p", "", cv.languages));

    const footer = makeElement("footer", "resume-footer");
    footer.append(makeElement("p", "", cv.note));
    footer.append(makeElement("p", "print-hint", cv.printHint));

    resume.append(header, education, projects, skills, languages, footer);
  }

  function renderLanguage() {
    const copy = content[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = copy.title;

    document.querySelector('meta[name="description"]').setAttribute("content", copy.description);
    document.querySelector('meta[property="og:title"]').setAttribute("content", copy.title);
    document.querySelector('meta[property="og:description"]').setAttribute("content", copy.description);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = getValue(copy, element.dataset.i18n);
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = getValue(copy, element.dataset.i18nAria);
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    renderProjects(copy);
    renderSkills(copy);
    renderResume(copy);
    languageToggle.setAttribute("aria-label", copy.language.aria);
    renderTheme();
  }

  function closeMenu() {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", content[language].nav.openMenu);
  }

  languageToggle.addEventListener("click", () => {
    language = language === "en" ? "ar" : "en";
    renderLanguage();
    closeMenu();
  });

  themeToggle.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", theme);
    renderTheme();
  });

  portraitButton.addEventListener("click", () => {
    portraitDialog.showModal();
  });

  portraitClose.addEventListener("click", () => {
    portraitDialog.close();
  });

  portraitDialog.addEventListener("click", (event) => {
    if (event.target === portraitDialog) portraitDialog.close();
  });

  portraitDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      portraitDialog.close();
    }
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? content[language].nav.openMenu : content[language].nav.closeMenu);
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  renderLanguage();
})();
