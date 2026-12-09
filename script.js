const projects = [
  {
    title: "Health+",
    description: "A friendly digital experience for healthcare.",
    tags: ["Services"],
    category: "Healthcare",
    image: "images/healthcare-website.png",
    imageAlt: "Screenshot of the Health+ healthcare website",
    link: "https://health-care-demo-website.vercel.app/",
    theme: "project-peach",
    symbol: "✳",
  },
  {
    title: "Banjbel Driving School",
    description: "A digital home for a driving school and its services.",
    tags: ["Services"],
    category: "Education",
    image: "images/banjbel-driving-school.png",
    imageAlt: "Screenshot of the Banjbel Driving School website",
    link: "https://banjbel-driving-launch.vercel.app/",
    theme: "project-lilac",
    symbol: "↗",
  },
  {
    title: "Landmark Kitchens",
    description: "A polished showcase for bespoke kitchen design.",
    tags: ["Services"],
    category: "Home & Living",
    image: "images/landmark-kitchens.png",
    imageAlt: "Screenshot of the Landmark Kitchens website",
    link: "https://landmark-kitchens.vercel.app/",
    theme: "project-sand",
    symbol: "✳",
  },
  {
    title: "Powderful Glow Shop",
    description: "An inviting storefront for beauty and self-care.",
    tags: ["Retail"],
    category: "E-commerce",
    image: "images/powerful-glow-shop.png",
    imageAlt: "Screenshot of the Powderful Glow Shop storefront",
    link: "https://powderful-glow-shop.lovable.app/",
    theme: "project-pink",
    symbol: "↗",
  },
  {
    title: "Summit Ridge",
    description: "A confident online presence for a roofing business.",
    tags: ["Services"],
    category: "Home Services",
    image: "images/summit-ridge-roofing.png",
    imageAlt: "Screenshot of the Summit Ridge Roofing website",
    link: "https://summit-peak-perfection.vercel.app/",
    theme: "project-blue",
    symbol: "✳",
  },
  {
    title: "Local Next Level",
    description: "A web project focused on helping local businesses.",
    tags: ["Services"],
    category: "Local Business",
    image: "images/next-level-local.png",
    imageAlt: "Screenshot of the Local Next Level website",
    link: "https://next-level-local.vercel.app/",
    theme: "project-green",
    symbol: "↗",
  },
  {
    title: "RAT Electrical, Solar & CCTV",
    description: "One place for electrical, solar and security services.",
    tags: ["Services"],
    category: "Electrical & Solar",
    image: "images/rat-electrical-solar-camera.png",
    imageAlt: "Screenshot of the RAT Electrical, Solar and CCTV website",
    link: "https://rat-electrical-solar-camera.vercel.app/",
    theme: "project-charcoal",
    symbol: "✳",
  },
  {
    title: "Wohlstand Events",
    description: "A bright, welcoming site for event planning.",
    tags: ["Events"],
    category: "Events",
    image: "images/wohlstand-events.png",
    imageAlt: "Screenshot of the Wohlstand Events website",
    link: "https://wohlstand-events.vercel.app/",
    theme: "project-yellow",
    symbol: "↗",
  },
];

const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-button");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-links");
const themeToggle = document.querySelector("#theme-toggle");
const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");
const languageFilter = document.querySelector("#language-filter");
const githubReposUrl = "https://api.github.com/users/TeslonixTechs/repos?per_page=100&sort=updated";
let repositories = [];

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Light mode" : "Dark mode";
}

try {
  applyTheme(localStorage.getItem("portfolio-theme") || "light");
} catch (error) {
  applyTheme("light");
  console.warn("Could not read the saved theme preference.", error);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all"
    ? projects
    : projects.filter((project) => project.tags.some((tag) => tag.toLowerCase() === filter.toLowerCase()));

  projectCount.textContent = `${String(visibleProjects.length).padStart(2, "0")} PROJECTS`;

  if (visibleProjects.length === 0) {
    projectGrid.innerHTML = "<p class=\"empty-projects\">No projects in this category yet.</p>";
    return;
  }

  projectGrid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card ${escapeHTML(project.theme)}">
      <div class="project-top">
        <span>${String(index + 1).padStart(2, "0")} / ${escapeHTML(project.category.toUpperCase())}</span>
        <span class="project-symbol" aria-hidden="true">${escapeHTML(project.symbol)}</span>
      </div>
      <div class="project-visual">
        <img class="project-screenshot" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt)}" loading="lazy">
      </div>
      <div class="project-info">
        <div>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>
          <div class="project-tags">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
        </div>
        <a href="${escapeHTML(project.link)}" target="_blank" rel="noreferrer" aria-label="Visit ${escapeHTML(project.title)} project">↗</a>
      </div>
    </article>
  `).join("");
}

function renderRepos(language = "all") {
  const visibleRepos = language === "all"
    ? repositories
    : repositories.filter((repo) => repo.language === language);

  if (visibleRepos.length === 0) {
    repoGrid.innerHTML = "<p class=\"empty-repos\">No repositories found for this language.</p>";
    return;
  }

  repoGrid.innerHTML = visibleRepos.map((repo) => {
    const updatedDate = new Date(repo.updated_at);
    const updated = Number.isNaN(updatedDate.getTime())
      ? ""
      : updatedDate.toLocaleDateString(undefined, { year: "numeric", month: "short" });
    const language = repo.language || "Language not specified";

    return `
      <article class="repo-card">
        <div class="repo-card-heading">
          <h3>${escapeHTML(repo.name)}</h3>
          <span class="repo-language">${escapeHTML(language)}</span>
        </div>
        <p>${escapeHTML(repo.description || "No description yet.")}</p>
        <div class="repo-card-footer">
          <span class="repo-stars" aria-label="${repo.stargazers_count} stars">★ ${Number(repo.stargazers_count).toLocaleString()}</span>
          ${updated ? `<span>Updated ${escapeHTML(updated)}</span>` : ""}
          <a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noreferrer" aria-label="View ${escapeHTML(repo.name)} on GitHub">View repo <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    `;
  }).join("");
}

function populateLanguageFilter() {
  const languages = [...new Set(repositories.map((repo) => repo.language).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));

  languageFilter.replaceChildren(new Option("All languages", "all"));
  languages.forEach((language) => {
    languageFilter.add(new Option(language, language));
  });
  languageFilter.disabled = false;
}

async function loadRepos() {
  repoStatus.textContent = "Loading repositories from GitHub…";
  repoGrid.replaceChildren();
  languageFilter.disabled = true;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(githubReposUrl, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub API request failed with status ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("GitHub API returned an unexpected response.");
    }

    repositories = data
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((first, second) => {
        const starDifference = second.stargazers_count - first.stargazers_count;
        return starDifference || new Date(second.updated_at) - new Date(first.updated_at);
      });

    if (repositories.length === 0) {
      repoStatus.textContent = "No public repositories found.";
      return;
    }

    repoStatus.textContent = `Showing ${repositories.length} public repositories, sorted by stars.`;
    populateLanguageFilter();
    renderRepos(languageFilter.value);
  } catch (error) {
    console.error("Could not load GitHub repositories.", error);
    repoStatus.innerHTML = `Couldn’t load repositories right now. Please try again. <button class="repo-retry" id="repo-retry" type="button">Retry</button>`;
    document.querySelector("#repo-retry").addEventListener("click", loadRepos);
  } finally {
    clearTimeout(timeout);
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    renderProjects(filter);
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.closest("a") || event.target.closest("#theme-toggle")) {
    return;
  }

  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
});

languageFilter.addEventListener("change", () => {
  renderRepos(languageFilter.value);
});

renderProjects();
loadRepos();
