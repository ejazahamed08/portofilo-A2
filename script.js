(() => {
  "use strict";

  const FEATURED_WORK = [
    {
      id: "W-01",
      title: "LLM Pipeline Explorer",
      type: "AI VISUALIZER // LIVE ON VERCEL",
      summary:
        "Single-page client-side application built to inspect how large language models tokenize text and project sentences into 3D embedding space.",
      specs: [
        "Frequency-sorted vocabulary builder with a live vocabulary-size slider, color-coded token chips, and ##-prefixed subword fallback for unknown words.",
        "Interactive 3D scatter plot in Plotly.js supporting both 64-bin hashed character-trigram vectors and in-browser all-MiniLM-L6-v2 embeddings via Transformers.js.",
        "Pairwise cosine similarity engine ranking the top-5 closest sentence pairs in real time."
      ],
      stack: ["HTML", "CSS", "JavaScript", "Plotly.js", "Transformers.js", "Vercel"],
      links: [
        { label: "LAUNCH LIVE APP", url: "https://llm-pipeline-explorer-mauve.vercel.app/", primary: true },
        { label: "GITHUB REPO", url: "https://github.com/ejazahamed08/llm-pipeline-explorer", primary: false }
      ]
    },
    {
      id: "W-02",
      title: "Employee Attrition Modeling",
      type: "MACHINE LEARNING // KAGGLE NOTEBOOK",
      summary:
        "Data analysis and supervised classification notebook exploring employee attrition drivers and evaluating tabular ML models.",
      specs: [
        "Exploratory analysis and feature inspection across workforce attrition records using Pandas and NumPy.",
        "Tabular preprocessing and predictive classification modeling with Scikit-learn.",
        "Published as a reproducible notebook on Kaggle."
      ],
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Kaggle"],
      links: [
        { label: "OPEN KAGGLE NOTEBOOK", url: "https://www.kaggle.com/code/ejazahamed/employee-attrition", primary: true }
      ]
    }
  ];

  const LAB_EXPERIMENTS = [
    {
      id: "L-13B1",
      title: "Video-to-GIF Optimizer (Worksheet 13B-1)",
      stack: ["Python", "OpenCV", "Pillow"],
      tags: ["Python", "OpenCV"],
      summary:
        "Media conversion pipeline that converts MP4 videos into lightweight, infinitely looping animated GIFs.",
      details: [
        "Keeps 1 out of every 3 video frames (~66% frame reduction) and downscales resolution to 30% using OpenCV INTER_AREA interpolation.",
        "Converts BGR frames to RGB and applies adaptive 128-color palette quantization in Pillow with optimization enabled."
      ],
      url: "https://github.com/ejazahamed08/worksheet-13b-1-video-to-gif"
    },
    {
      id: "L-13B2",
      title: "Turtle-to-PNG Exporter & Receipt OCR (Worksheet 13B-2)",
      stack: ["Python", "Turtle", "Pillow", "PyTesseract"],
      tags: ["Python", "OCR"],
      summary:
        "Two Python automation scripts combining Tkinter vector canvas export with optical character recognition.",
      details: [
        "Renders geometric shapes in Python turtle, exports PostScript (.eps), and rasterizes to PNG via Pillow.",
        "Extracts plain text from receipt images using pytesseract and Pillow."
      ],
      url: "https://github.com/ejazahamed08/worksheet-13b-2-turtle-png-ocr"
    },
    {
      id: "L-12A",
      title: "Log File Parser & Severity Splitter (Worksheet 12A)",
      stack: ["Python", "Stdlib I/O"],
      tags: ["Python"],
      summary:
        "Zero-dependency Python log processor that reads raw application logs line by line and routes entries by severity.",
      details: [
        "Separates ERROR, WARNING, INFO, and DEBUG lines into dedicated output log files using standard file I/O."
      ],
      url: "https://github.com/ejazahamed08/worksheet-12a-log-parser"
    },
    {
      id: "L-13A",
      title: "Media Format Converter & QR Tool (Worksheet 13A)",
      stack: ["CLI", "FFmpeg", "qrencode"],
      tags: ["CLI"],
      summary:
        "Command-line multimedia workflow converting video and image assets across formats and generating QR codes.",
      details: [
        "Converted media assets across MP4, MKV, AVI, MPEG, GIF, PNG, and JPEG formats and generated QR codes via qrencode."
      ],
      url: "https://github.com/ejazahamed08/worksheet-13a-media-converter-qr"
    }
  ];

  const VIEW_LABELS = {
    overview: "01 / OVERVIEW",
    work: "02 / SELECTED WORK",
    lab: "03 / LAB INDEX",
    spec: "04 / SPEC & CONTACT"
  };

  let activeLabFilter = "ALL";
  let openLabId = "L-13B1";
  let toastTimer = null;

  const railTabs = document.querySelectorAll(".rail-tab");
  const panes = document.querySelectorAll(".view-pane");
  const viewKicker = document.getElementById("viewKicker");
  const workList = document.getElementById("workList");
  const labRows = document.getElementById("labRows");
  const labFilterButtons = document.querySelectorAll("[data-lab-filter]");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const clockEl = document.getElementById("clockIST");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg.toUpperCase();
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  // Live Bengaluru (IST) Clock
  function updateClock() {
    try {
      const now = new Date();
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(now);
    } catch {
      clockEl.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Theme Toggle (Dark Mode default)
  const savedTheme = localStorage.getItem("swiss-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeLabel.textContent = savedTheme.toUpperCase();
  }

  themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeLabel.textContent = next.toUpperCase();
    localStorage.setItem("swiss-portfolio-theme", next);
    showToast(`Theme: ${next}`);
  });

  // View Switching
  function switchView(viewName) {
    if (!VIEW_LABELS[viewName]) return;

    railTabs.forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    panes.forEach((pane) => {
      const active = pane.dataset.pane === viewName;
      pane.hidden = !active;
      pane.classList.toggle("active", active);
    });

    viewKicker.textContent = VIEW_LABELS[viewName];
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  railTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  document.querySelectorAll("[data-view-jump]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(el.dataset.viewJump);
    });
  });

  // Keyboard shortcuts 1–4
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;

    if (e.key === "1") switchView("overview");
    if (e.key === "2") switchView("work");
    if (e.key === "3") switchView("lab");
    if (e.key === "4") switchView("spec");
  });

  // Render Featured Work
  function renderWork() {
    workList.innerHTML = FEATURED_WORK.map(
      (item) => `
        <article class="work-item">
          <div class="work-left">
            <div>
              <span class="work-index">${item.id} // ${item.type}</span>
              <h3>${item.title}</h3>
              <p class="work-summary">${item.summary}</p>
            </div>
            <div class="card-actions">
              ${item.links
                .map(
                  (link) =>
                    `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="swiss-btn ${
                      link.primary ? "primary" : ""
                    }">${link.label} &nearr;</a>`
                )
                .join("")}
            </div>
          </div>
          <div class="work-right">
            <ul class="spec-list">
              ${item.specs.map((s) => `<li><span>${s}</span></li>`).join("")}
            </ul>
            <div class="stack-line">
              ${item.stack.map((t) => `<span class="mono-chip">${t}</span>`).join("")}
            </div>
          </div>
        </article>`
    ).join("");
  }

  // Render Lab Index Rows
  function renderLab() {
    const filtered = LAB_EXPERIMENTS.filter(
      (item) => activeLabFilter === "ALL" || item.tags.includes(activeLabFilter)
    );

    if (filtered.length === 0) {
      labRows.innerHTML = `<div class="grid-cell"><p class="mono-muted">NO MATCHING EXPERIMENTS</p></div>`;
      return;
    }

    labRows.innerHTML = filtered
      .map((item) => {
        const isOpen = openLabId === item.id;
        return `
          <div class="lab-row ${isOpen ? "open" : ""}">
            <button type="button" class="lab-row-trigger" data-lab-id="${item.id}" aria-expanded="${isOpen}">
              <span class="lab-id">${item.id}</span>
              <span class="lab-title">${item.title}</span>
              <span class="lab-stack">${item.stack.join(" / ")}</span>
              <span class="lab-toggle">${isOpen ? "CLOSE [-]" : "INSPECT [+]"}</span>
            </button>
            <div class="lab-detail" ${isOpen ? "" : "hidden"}>
              <div class="lab-detail-inner">
                <p>${item.summary}</p>
                <ul class="spec-list">
                  ${item.details.map((d) => `<li><span>${d}</span></li>`).join("")}
                </ul>
                <div>
                  <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="swiss-btn small primary">VIEW REPOSITORY &nearr;</a>
                </div>
              </div>
            </div>
          </div>`;
      })
      .join("");
  }

  labRows.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lab-id]");
    if (!trigger) return;
    const id = trigger.dataset.labId;
    openLabId = openLabId === id ? null : id;
    renderLab();
  });

  labFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      labFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeLabFilter = btn.dataset.labFilter;
      const firstMatch = LAB_EXPERIMENTS.find(
        (item) => activeLabFilter === "ALL" || item.tags.includes(activeLabFilter)
      );
      openLabId = firstMatch ? firstMatch.id : null;
      renderLab();
    });
  });

  // Interactive Skill Tag Jump
  document.querySelectorAll("[data-skill-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const skill = btn.dataset.skillJump;
      const labMatch = LAB_EXPERIMENTS.find(
        (item) =>
          item.tags.includes(skill) ||
          item.stack.some((s) => s.toLowerCase() === skill.toLowerCase())
      );
      const workMatch = FEATURED_WORK.find((item) =>
        item.stack.some((s) => s.toLowerCase() === skill.toLowerCase())
      );

      if (workMatch) {
        switchView("work");
        showToast(`Showing work using ${skill}`);
      } else if (labMatch) {
        activeLabFilter = labMatch.tags.includes(skill) ? skill : "ALL";
        labFilterButtons.forEach((b) => {
          b.classList.toggle("active", b.dataset.labFilter === activeLabFilter);
        });
        openLabId = labMatch.id;
        renderLab();
        switchView("lab");
        showToast(`Opened lab using ${skill}`);
      } else {
        showToast(`${skill} — active in coursework`);
      }
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.copyLabel || "Value";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  });

  renderWork();
  renderLab();
})();
