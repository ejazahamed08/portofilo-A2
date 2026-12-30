(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "llm-pipeline-explorer",
      title: "LLM Pipeline Explorer",
      categoryLabel: "AI & Web App",
      categories: ["ai-ml", "web"],
      live: true,
      summary:
        "Interactive client-side web app visualizing how large language models tokenize text and embed sentences in 3D space.",
      highlights: [
        "Frequency-sorted vocabulary builder with a live vocabulary-size slider, color-coded token chips, and ##-prefixed subword fallback for unknown words.",
        "3D sentence embedding scatter plot powered by Plotly.js with two modes: 64-bin hashed character-trigram vectors and in-browser all-MiniLM-L6-v2 embeddings via Transformers.js.",
        "Computes pairwise cosine similarity across full embeddings and ranks the top-5 closest sentence pairs."
      ],
      tags: ["HTML", "CSS", "JavaScript", "Plotly.js", "Transformers.js", "Vercel"],
      links: [
        { label: "Live Demo", url: "https://llm-pipeline-explorer-mauve.vercel.app/", primary: true },
        { label: "GitHub Repo", url: "https://github.com/ejazahamed08/llm-pipeline-explorer", primary: false }
      ]
    },
    {
      id: "employee-attrition",
      title: "Employee Attrition Analysis & Modeling",
      categoryLabel: "Machine Learning",
      categories: ["ai-ml", "python"],
      live: false,
      summary:
        "Kaggle data science notebook exploring workforce attrition drivers and building tabular ML classification models.",
      highlights: [
        "Performs exploratory data analysis and feature inspection on employee attrition records using Pandas and NumPy.",
        "Preprocesses tabular features and evaluates predictive classification models in Scikit-learn.",
        "Published and reproducible directly on Kaggle."
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Kaggle"],
      links: [
        { label: "View Kaggle Notebook", url: "https://www.kaggle.com/code/ejazahamed/employee-attrition", primary: true }
      ]
    },
    {
      id: "video-to-gif",
      title: "Video-to-GIF Optimizer (Worksheet 13B-1)",
      categoryLabel: "Python & Media",
      categories: ["python"],
      live: false,
      summary:
        "Python media conversion pipeline transforming MP4 videos into lightweight, infinitely looping animated GIFs.",
      highlights: [
        "Subsamples every third video frame (~66% reduction) and downscales resolution to 30% using OpenCV INTER_AREA interpolation.",
        "Converts BGR frames to RGB and applies adaptive 128-color palette quantization in Pillow with optimization enabled.",
        "Includes an image inspection utility for checking image format, dimensions, and color mode."
      ],
      tags: ["Python", "OpenCV", "Pillow", "Git"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/ejazahamed08/worksheet-13b-1-video-to-gif", primary: true }
      ]
    },
    {
      id: "turtle-png-ocr",
      title: "Turtle Vector Exporter & Receipt OCR (13B-2)",
      categoryLabel: "Python & OCR",
      categories: ["python"],
      live: false,
      summary:
        "Python automation utilities combining Turtle vector-to-PNG export with optical character recognition for receipts.",
      highlights: [
        "Draws geometric primitives on a Tkinter turtle canvas, exports PostScript (.eps), and rasterizes to PNG via Pillow.",
        "Extracts plain text from receipt images using pytesseract and Pillow.",
        "Documented macOS setup workflow covering python-tk, Ghostscript, and Pillow."
      ],
      tags: ["Python", "Pillow", "PyTesseract", "Git"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/ejazahamed08/worksheet-13b-2-turtle-png-ocr", primary: true }
      ]
    },
    {
      id: "log-parser",
      title: "Log Parser & Severity Splitter (Worksheet 12A)",
      categoryLabel: "Python Utility",
      categories: ["python"],
      live: false,
      summary:
        "Lightweight zero-dependency Python log processor that splits raw logs by severity level for faster debugging.",
      highlights: [
        "Streams application logs line by line using standard Python file I/O with zero external dependencies.",
        "Routes ERROR, WARNING, INFO, and DEBUG entries into dedicated output log files."
      ],
      tags: ["Python", "Git"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/ejazahamed08/worksheet-12a-log-parser", primary: true }
      ]
    },
    {
      id: "media-converter-qr",
      title: "Media Format Converter & QR Tool (13A)",
      categoryLabel: "CLI & Media",
      categories: ["python"],
      live: false,
      summary:
        "CLI multimedia workflow converting video and image assets across formats and generating scannable QR codes.",
      highlights: [
        "Converted video and image assets across MP4, MKV, AVI, MPEG, GIF, PNG, and JPEG formats.",
        "Generated QR codes directly from the command line using qrencode."
      ],
      tags: ["CLI", "Git"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/ejazahamed08/worksheet-13a-media-converter-qr", primary: true }
      ]
    }
  ];

  const TERMINAL_SNIPPETS = {
    about: `<span class="tok-com">// Ejaz Ahamed Khan — Developer Profile</span>
{
  <span class="tok-key">"name"</span>: <span class="tok-str">"Ejaz Ahamed Khan"</span>,
  <span class="tok-key">"college"</span>: <span class="tok-str">"Newton School of Technology, Bengaluru"</span>,
  <span class="tok-key">"degree"</span>: <span class="tok-str">"B.Tech CSE (2026–2030)"</span>,
  <span class="tok-key">"focus"</span>: [<span class="tok-str">"AI &amp; ML"</span>, <span class="tok-str">"Python Systems"</span>, <span class="tok-str">"Interactive Web"</span>],
  <span class="tok-key">"status"</span>: <span class="tok-str">"Building &amp; learning in Year 1"</span>
}`,
    stack: `<span class="tok-com"># Core tools I build with</span>
<span class="tok-kw">languages</span> = [<span class="tok-str">"Python"</span>, <span class="tok-str">"SQL"</span>, <span class="tok-str">"HTML"</span>, <span class="tok-str">"CSS"</span>, <span class="tok-str">"JavaScript"</span>]

<span class="tok-kw">ml_and_data</span> = [
    <span class="tok-str">"NumPy"</span>, <span class="tok-str">"Pandas"</span>, <span class="tok-str">"Scikit-learn"</span>, <span class="tok-str">"Transformers.js"</span>
]

<span class="tok-kw">media_and_viz</span> = [<span class="tok-str">"OpenCV"</span>, <span class="tok-str">"Pillow"</span>, <span class="tok-str">"PyTesseract"</span>, <span class="tok-str">"Plotly.js"</span>]`,
    links: `<span class="tok-com"># Quick links</span>
<span class="tok-kw">GITHUB</span>=<span class="tok-str">"https://github.com/ejazahamed08"</span>
<span class="tok-kw">KAGGLE</span>=<span class="tok-str">"https://www.kaggle.com/ejazahamed"</span>
<span class="tok-kw">CODEFORCES</span>=<span class="tok-str">"https://codeforces.com/profile/Ejaz_Ahamed"</span>
<span class="tok-kw">EMAIL</span>=<span class="tok-str">"ejazahamed08@gmail.com"</span>`
  };

  let activeCategory = "all";
  let activeSkill = null;
  let toastTimer = null;

  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const skillChips = document.querySelectorAll(".skill-chip");
  const activeSkillBanner = document.getElementById("activeSkillBanner");
  const activeSkillText = document.getElementById("activeSkillText");
  const clearSkillFilter = document.getElementById("clearSkillFilter");
  const terminalCode = document.getElementById("terminalCode");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const themeToggle = document.getElementById("themeToggle");
  const projectModal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModal");
  const cmdModal = document.getElementById("cmdModal");
  const cmdTrigger = document.getElementById("cmdTrigger");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const toastEl = document.getElementById("toast");

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Theme initialization (Dark mode default)
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    showToast(`Switched to ${next} mode`);
  });

  // Terminal tabs
  function renderTerminal(tabKey) {
    terminalCode.innerHTML = TERMINAL_SNIPPETS[tabKey] || TERMINAL_SNIPPETS.about;
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderTerminal(btn.dataset.tab);
    });
  });

  renderTerminal("about");

  // Render projects
  function renderProjects() {
    const filtered = PROJECTS.filter((project) => {
      const catMatch =
        activeCategory === "all" || project.categories.includes(activeCategory);
      const skillMatch =
        !activeSkill ||
        project.tags.some((t) => t.toLowerCase() === activeSkill.toLowerCase());
      return catMatch && skillMatch;
    });

    if (activeSkill) {
      activeSkillBanner.hidden = false;
      activeSkillText.textContent = `Showing ${filtered.length} project${filtered.length === 1 ? "" : "s"} using "${activeSkill}"`;
    } else {
      activeSkillBanner.hidden = true;
    }

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="surface-card" style="grid-column: 1 / -1; text-align: center;">
          <p class="muted">No projects match this filter combination yet.</p>
        </div>`;
      return;
    }

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const primaryLink = project.links[0];
        const tagsHtml = project.tags
          .slice(0, 4)
          .map((tag) => `<span class="tech-tag">${tag}</span>`)
          .join("");
        return `
          <article class="project-card">
            <div>
              <div class="project-top">
                <span class="project-badge">${project.categoryLabel}</span>
                ${project.live ? '<span class="live-dot">&bull; Live</span>' : ""}
              </div>
              <h3>${project.title}</h3>
              <p class="project-desc">${project.summary}</p>
              <div class="tag-row">${tagsHtml}</div>
            </div>
            <div class="card-footer">
              <button type="button" class="inspect-btn" data-project-id="${project.id}">
                Inspect details &rarr;
              </button>
              <a href="${primaryLink.url}" target="_blank" rel="noopener noreferrer" class="ext-link">
                ${primaryLink.label} &nearr;
              </a>
            </div>
          </article>`;
      })
      .join("");
  }

  // Category filter clicks
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      renderProjects();
    });
  });

  // Skill chip filter clicks
  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const skill = chip.dataset.skill;
      if (activeSkill === skill) {
        activeSkill = null;
        chip.classList.remove("active");
      } else {
        skillChips.forEach((c) => c.classList.remove("active"));
        activeSkill = skill;
        chip.classList.add("active");
        activeCategory = "all";
        filterButtons.forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === "all");
        });
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      }
      renderProjects();
    });
  });

  clearSkillFilter.addEventListener("click", () => {
    activeSkill = null;
    skillChips.forEach((c) => c.classList.remove("active"));
    renderProjects();
  });

  // Project Detail Modal
  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById("modalCategory").textContent = project.categoryLabel;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSummary").textContent = project.summary;
    document.getElementById("modalHighlights").innerHTML = project.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");
    document.getElementById("modalTags").innerHTML = project.tags
      .map((tag) => `<span class="tech-tag">${tag}</span>`)
      .join("");
    document.getElementById("modalLinks").innerHTML = project.links
      .map(
        (link) =>
          `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${
            link.primary ? "btn-primary" : "btn-secondary"
          }">${link.label} &nearr;</a>`
      )
      .join("");

    projectModal.hidden = false;
  }

  function closeModals() {
    projectModal.hidden = true;
    cmdModal.hidden = true;
  }

  projectsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project-id]");
    if (btn) {
      openProjectModal(btn.dataset.projectId);
    }
  });

  closeModalBtn.addEventListener("click", closeModals);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModals();
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.copyLabel || "Text";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  });

  // Command Palette
  const COMMANDS = [
    ...PROJECTS.map((p) => ({
      label: p.title,
      meta: "Project",
      run: () => openProjectModal(p.id)
    })),
    {
      label: "Toggle Dark / Light Theme",
      meta: "Theme",
      run: () => themeToggle.click()
    },
    {
      label: "Copy Email (ejazahamed08@gmail.com)",
      meta: "Contact",
      run: async () => {
        try {
          await navigator.clipboard.writeText("ejazahamed08@gmail.com");
          showToast("Email copied to clipboard");
        } catch {
          showToast("Email: ejazahamed08@gmail.com");
        }
      }
    },
    {
      label: "Jump to Skills",
      meta: "Section",
      run: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" })
    },
    {
      label: "Jump to Education & Profiles",
      meta: "Section",
      run: () => document.getElementById("background").scrollIntoView({ behavior: "smooth" })
    },
    {
      label: "Open GitHub (@ejazahamed08)",
      meta: "External",
      run: () => window.open("https://github.com/ejazahamed08", "_blank", "noopener")
    }
  ];

  function renderCommands(query = "") {
    const q = query.trim().toLowerCase();
    const matches = COMMANDS.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      cmdList.innerHTML = `<li class="cmd-item"><span class="cmd-meta">No matching commands</span></li>`;
      return;
    }

    cmdList.innerHTML = matches
      .map(
        (cmd, idx) => `
          <li class="cmd-item" data-cmd-idx="${idx}" role="option">
            <span>${cmd.label}</span>
            <span class="cmd-meta">${cmd.meta}</span>
          </li>`
      )
      .join("");

    cmdList.querySelectorAll(".cmd-item").forEach((el, idx) => {
      el.addEventListener("click", () => {
        closeModals();
        matches[idx].run();
      });
    });
  }

  function openCmdPalette() {
    cmdModal.hidden = false;
    cmdInput.value = "";
    renderCommands("");
    setTimeout(() => cmdInput.focus(), 20);
  }

  cmdTrigger.addEventListener("click", openCmdPalette);
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeModals();
  });
  cmdInput.addEventListener("input", () => renderCommands(cmdInput.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.hidden) openCmdPalette();
      else closeModals();
    } else if (e.key === "Escape") {
      closeModals();
    }
  });

  renderProjects();
})();
