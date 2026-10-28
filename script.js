// Concept 4: Clean Editorial Light Mode Scripts & Component-Based Renderer

/**
 * Fallback portfolio data used when fetch is unavailable (e.g. file:/// protocol).
 */
const DEFAULT_PORTFOLIO_DATA = {
  experiences: [
    {
      institution: "Ant International",
      institutionUrl: "https://www.ant-intl.com/en/",
      period: "01/2026 — 07/2026",
      role: "Backend Engineer Intern",
      notes: [
        "WorldFirst Onboarding KYB & KYC form enhancements across multiple regions",
        "Implemented solutions to fetch relevant onboarding data, <strong>rescuing potential L3 users by 6%</strong>.",
        "Participated in internal Qoder skill review, providing insightful A/B Tested results for improvements.",
        "Contributed valid suggestions during joint debugging discussions across different teams.",
        "Consistently produced strictly formatted System Analysis documents recording all findings and solutions."
      ],
      skillsLearned: [
        "Scrum Lifecycle",
        "Software Architecture",
        "Design Patterns",
        "Agentic AI",
        "Prompt Engineering",
        "Context Management",
        "Inter-team Communication",
        "MCP Call"
      ]
    },
    {
      institution: "Hashtech It Enterprise",
      institutionUrl: "https://www.facebook.com/HashtechItEnterprise/",
      period: "11/2023 — 01/2024",
      role: "Technical Intern",
      notes: [
        "Diagnosed hardware failures across diverse consumer and corporate electronics and replaced faulty parts.",
        "Cleanly restored corrupted file systems and drive sectors for corporate clients with zero tolerance.",
        "Built a custom computer with specifically requested peripherals; benchmarked with completed drive setup.",
        "Deconstructed large volume of crypto-mining GPU for deep cleaning, refurbishing used components."
      ],
      skillsLearned: [
        "Customer Requirements Capture",
        "Operating Systems",
        "Benchmarks",
        "Attention to Details"
      ]
    }
  ],
  projects: [
    {
      id: "proj-editorial-output-auditor",
      title: "Output Auditor",
      meta: "Local AI • n8n • RAG • Loop Engineering",
      description: "A self-hosted automated evaluation pipeline constructed using prompt engineering, OpsX, and n8n orchestration. Executes localized Retrieval-Augmented Generation (RAG) leveraging ChromaDB vector store, Flask microservices, and Ollama local models to audit AI generation passes with zero cloud dependency.",
      tags: [
        "Python",
        "n8n",
        "OpenSpec",
        "Flask",
        "ChromaDB",
        "Ollama"
      ],
      links: [
        {
          text: "Examine Repository ↗",
          url: "https://github.com/vrybadplayer/Output-Auditor",
          solid: true
        }
      ],
      image: {
        src: "./assets/OutputAuditor.png",
        alt: "Output Auditor System Architecture and Telemetry Screen"
      }
    },
    {
      id: "proj-editorial-personalized-humanizer",
      title: "Personalized Humanizer",
      meta: "NLP Stylometry • Syntax Modeling • Ollama • AI Detection",
      description: "Extracts unique stylometric signatures and idiosyncratic syntax from authentic hand-written and typed manuscripts. Generates profile-specific anti-AI instruction payloads and dynamic prompt wrappers, preventing unnatural cadence detection while helping students learn effective prompt engineering techniques.",
      tags: [
        "Python",
        "TypeScript",
        "Ollama",
        "Stylometry"
      ],
      links: [
        {
          text: "Examine Repository ↗",
          url: "https://github.com/vrybadplayer/Personalized-Humanizer",
          solid: true
        }
      ],
      image: {
        src: "./assets/PersonalizedHumanizer.png",
        alt: "Personalized Humanizer Stylometry Variance Graph"
      }
    },
    {
      id: "proj-editorial-smart-irrigation",
      title: "IoT Smart Irrigation System",
      meta: "Motion Detection • C++ • Flutter • API • Full-stack",
      description: "Final Year Project integrating hardware microcontroller circuits with a cross-platform Flutter application. Enables precision agricultural monitoring through real-time soil moisture sensors, telemetry sync, remote actuator controls, and motion-triggered security camera.",
      tags: [
        "Dart",
        "C++",
        "Arduino",
        "ESP8266"
      ],
      links: [
        {
          text: "Hardware (C++) ↗",
          url: "https://github.com/vrybadplayer/ESP8266-FYP",
          solid: true
        },
        {
          text: "Software (Dart) ↗",
          url: "https://github.com/vrybadplayer/final_year_project",
          solid: false
        }
      ],
      image: {
        src: "./assets/SmartIrrigationSystem.png",
        alt: "IoT Smart Agriculture Irrigation Sensor Dashboard"
      }
    }
  ]
};

/**
 * Escapes plain text for safe insertion into HTML attribute values.
 */
function escapeAttr(text) {
  if (typeof text !== "string") return "";
  return text.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/**
 * Escapes plain text for safe insertion into HTML content.
 */
function escapeHtml(text) {
  if (typeof text !== "string") return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Component: Render a single experience entry into the editorial tenure format.
 */
function renderExperienceItem(item) {
  const institutionMarkup = item.institutionUrl
    ? `<a href="${escapeAttr(item.institutionUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.institution)}</a>`
    : escapeHtml(item.institution);

  const notesMarkup = Array.isArray(item.notes)
    ? item.notes.map(note => `                <li>\n                  ${note}\n                </li>`).join("\n")
    : "";

  const skillsMarkup = Array.isArray(item.skillsLearned)
    ? item.skillsLearned.map(skill => `                <span class="editorial-tag">${escapeHtml(skill)}</span>`).join("\n")
    : "";

  return `          <div class="tenure-block">
            <div>
              <div class="tenure-institution">${institutionMarkup}</div>
              <div class="tenure-dates">${escapeHtml(item.period)}</div>
            </div>
            <div>
              <div class="tenure-role-title">${escapeHtml(item.role)}</div>
              <ul class="tenure-notes">
${notesMarkup}
              </ul>
              <br>
              <div class="skills-learned">Skills Learned</div>
              <div class="skills-learned-list">
${skillsMarkup}
              </div>
            </div>
          </div>`;
}

/**
 * Component: Render a single project row into the editorial showcase format.
 */
function renderProjectItem(project) {
  const idAttr = project.id ? ` id="${escapeAttr(project.id)}"` : "";

  const tagsMarkup = Array.isArray(project.tags)
    ? project.tags.map(tag => `              <span class="editorial-tag">${escapeHtml(tag)}</span>`).join("\n")
    : "";

  const linksMarkup = Array.isArray(project.links)
    ? project.links.map(link => {
        const solidClass = link.solid ? " solid" : "";
        return `              <a href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer" class="btn-editorial${solidClass}">\n                ${escapeHtml(link.text)}\n              </a>`;
      }).join("\n")
    : "";

  const imageSrc = project.image && project.image.src ? escapeAttr(project.image.src) : "";
  const imageAlt = project.image && project.image.alt ? escapeAttr(project.image.alt) : escapeAttr(project.title);

  return `        <article class="project-editorial-row"${idAttr}>
          <div>
            <h3 class="project-title-editorial">${escapeHtml(project.title)}</h3>
            <div class="project-meta-editorial">${escapeHtml(project.meta || "")}</div>
            <p class="project-desc-editorial">
              ${escapeHtml(project.description || "")}
            </p>
            <div class="tag-list-editorial">
${tagsMarkup}
            </div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
${linksMarkup}
            </div>
          </div>
          <div class="project-figure">
            <img src="${imageSrc}" alt="${imageAlt}" loading="lazy">
          </div>
        </article>`;
}

/**
 * Mounts portfolio data into the corresponding DOM container elements.
 */
function renderPortfolio(data) {
  const experienceContainer = document.getElementById("experience-list");
  if (experienceContainer && Array.isArray(data.experiences)) {
    experienceContainer.innerHTML = data.experiences.map(renderExperienceItem).join("\n\n");
  }

  const projectsContainer = document.getElementById("projects-list");
  if (projectsContainer && Array.isArray(data.projects)) {
    projectsContainer.innerHTML = data.projects.map(renderProjectItem).join("\n\n");
  }

  window.dispatchEvent(new CustomEvent("portfolioRendered", { detail: data }));
}

/**
 * Asynchronously loads configuration from portfolio-data.json and renders sections.
 */
async function loadAndRenderPortfolio(configUrl = "./portfolio-data.json") {
  try {
    const response = await fetch(configUrl);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status} fetching ${configUrl}`);
    }
    const data = await response.json();
    renderPortfolio(data);
  } catch (error) {
    console.warn("Notice: Fetching portfolio JSON encountered an issue, using fallback dataset:", error);
    renderPortfolio(DEFAULT_PORTFOLIO_DATA);
  }
}

/**
 * Toast notifications
 */
function triggerToast(message) {
  let toast = document.getElementById("editorial-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "editorial-toast";
    toast.className = "editorial-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/**
 * Clipboard email helper
 */
function copyAuthorEmail() {
  const email = "powyieyuaw@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      triggerToast("Copied powyieyuaw@gmail.com to clipboard");
    }).catch(() => {
      triggerToast("Email: powyieyuaw@gmail.com");
    });
  } else {
    triggerToast("Email: powyieyuaw@gmail.com");
  }
}

/**
 * Initialization lifecycle
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Render dynamic experiences and projects from JSON configuration
  loadAndRenderPortfolio("./portfolio-data.json");

  // 2. Wire copy email actions
  const copyBtn = document.getElementById("copy-email-editorial");
  if (copyBtn) {
    copyBtn.addEventListener("click", copyAuthorEmail);
  }

  const copyFooter = document.getElementById("copy-email-footer-ed");
  if (copyFooter) {
    copyFooter.addEventListener("click", (e) => {
      e.preventDefault();
      copyAuthorEmail();
    });
  }
});
