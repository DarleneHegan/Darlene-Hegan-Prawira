/**
 * Main Interactive Controller for Darlene Hegan Prawira Portfolio
 * Vanilla ES6+ JavaScript (no external libraries).
 */
(function () {
  "use strict";

  /* ---------- Utilities ---------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- 1. Mobile Navigation Drawer ---------- */
  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isExpanded);
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a[href]")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  /* ---------- 2. Scroll Spy for Landing Page Navbar ---------- */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    const sections = navLinks
      .map(function (link) {
        return document.getElementById(link.dataset.section);
      })
      .filter(Boolean);

    if (!sections.length) return;

    function setActive(id) {
      navLinks.forEach(function (link) {
        const active = link.dataset.section === id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------- 3. Hero Rotating Headline with Pause Control (R-39) ---------- */
  function initHeroRotator() {
    const el = document.querySelector("[data-role-rotator]");
    const toggleBtn = document.querySelector("[data-rotator-toggle]");
    if (!el) return;

    const roles = [
      "Data Analyst",
      "IT Business & System Analyst",
      "Aspiring AI & Software Builder"
    ];

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currentIndex = 0;
    let isPaused = prefersReduced;
    let timerId = null;

    function updateToggleLabel() {
      if (!toggleBtn) return;
      toggleBtn.textContent = isPaused ? "Play" : "Pause";
      toggleBtn.setAttribute("aria-pressed", String(isPaused));
      toggleBtn.setAttribute(
        "aria-label",
        isPaused ? "Resume rotating role titles" : "Pause rotating role titles"
      );
    }

    function step() {
      el.classList.add("is-switching");
      window.setTimeout(function () {
        currentIndex = (currentIndex + 1) % roles.length;
        el.textContent = roles[currentIndex];
        el.classList.remove("is-switching");
      }, 220);
    }

    function start() {
      if (timerId) window.clearInterval(timerId);
      timerId = window.setInterval(step, 2500);
    }

    function stop() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    el.textContent = roles[0];
    updateToggleLabel();

    if (!isPaused) {
      start();
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        isPaused = !isPaused;
        updateToggleLabel();
        if (isPaused) {
          stop();
        } else {
          step();
          start();
        }
      });
    }
  }

  /* ---------- 4. Copy Email with Live Feedback ---------- */
  function initCopyEmail() {
    const btn = document.querySelector("[data-copy-email]");
    const feedback = document.querySelector("[data-copy-feedback]");
    if (!btn) return;

    const email = btn.dataset.copyEmail || "darlene.prawira@gmail.com";
    let resetTimer = null;

    function announce(message) {
      if (feedback) {
        feedback.textContent = message;
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        if (feedback) feedback.textContent = "";
      }, 3500);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (_err) {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    }

    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            announce("Email copied: " + email);
          })
          .catch(function () {
            const ok = fallbackCopy(email);
            announce(
              ok
                ? "Email copied: " + email
                : "Copy failed. Please copy manually: " + email
            );
          });
      } else {
        const ok = fallbackCopy(email);
        announce(
          ok
            ? "Email copied: " + email
            : "Copy failed. Please copy manually: " + email
        );
      }
    });
  }

  /* ---------- 5. Archive Page Multi-Tag Filter (projects.html) ---------- */
  function initProjectsArchive() {
    const grid = document.querySelector("[data-archive-grid]");
    const countEl = document.querySelector("[data-filter-count]");
    const stateContainer = document.querySelector("[data-archive-state]");
    const filterButtons = Array.from(document.querySelectorAll("[data-filter-category]"));
    if (!grid || !filterButtons.length) return;

    const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : null;

    // R-27: Explicit error state if dataset failed to load
    if (!projects) {
      grid.innerHTML = "";
      if (countEl) countEl.textContent = "Unable to load project data";
      if (stateContainer) {
        stateContainer.hidden = false;
        stateContainer.innerHTML =
          '<div class="state-panel" role="alert">' +
          '<h2 class="state-panel__title">Project data could not be loaded</h2>' +
          '<p class="state-panel__desc">The dataset file js/projects-data.js is unavailable. Reload the page to try again.</p>' +
          '<button type="button" class="btn-primary" data-reload-page>Reload Page</button>' +
          "</div>";
        const reloadBtn = stateContainer.querySelector("[data-reload-page]");
        if (reloadBtn) {
          reloadBtn.addEventListener("click", function () {
            window.location.reload();
          });
        }
      }
      return;
    }

    let activeCategory = "ALL";

    function render(category) {
      activeCategory = category;

      filterButtons.forEach(function (btn) {
        const isCurrent = btn.dataset.filterCategory === category;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      const filtered =
        category === "ALL"
          ? projects
          : projects.filter(function (project) {
              return (
                Array.isArray(project.categories) &&
                project.categories.indexOf(category) !== -1
              );
            });

      if (countEl) {
        countEl.textContent =
          "Showing " + filtered.length + " of " + projects.length + " projects";
      }

      // R-27: Explicit empty state when no project matches
      if (filtered.length === 0) {
        grid.innerHTML = "";
        if (stateContainer) {
          stateContainer.hidden = false;
          stateContainer.innerHTML =
            '<div class="state-panel" role="status">' +
            '<h2 class="state-panel__title">No projects in "' +
            escapeHTML(category) +
            '" yet</h2>' +
            '<p class="state-panel__desc">No archived case studies match this filter. Reset to view all ' +
            projects.length +
            " projects.</p>" +
            '<button type="button" class="btn-primary" data-reset-filter>Show All Projects</button>' +
            "</div>";
          const resetBtn = stateContainer.querySelector("[data-reset-filter]");
          if (resetBtn) {
            resetBtn.addEventListener("click", function () {
              render("ALL");
            });
          }
        }
        return;
      }

      if (stateContainer) {
        stateContainer.hidden = true;
        stateContainer.innerHTML = "";
      }

      grid.innerHTML = filtered
        .map(function (project) {
          const categoryPills = project.categories
            .map(function (cat) {
              return '<span class="tag-pill">' + escapeHTML(cat) + "</span>";
            })
            .join("");

          const awardHtml = project.awardBadge
            ? '<span class="award-badge">' + escapeHTML(project.awardBadge) + "</span>"
            : "";

          const stackHtml = project.techStack
            .map(function (item) {
              return '<li class="stack-chip">' + escapeHTML(item) + "</li>";
            })
            .join("");

          return (
            '<article class="archive-card">' +
            '<div class="archive-card__tags">' +
            categoryPills +
            awardHtml +
            "</div>" +
            '<h2 class="archive-card__title">' +
            escapeHTML(project.title) +
            "</h2>" +
            '<p class="archive-card__summary">' +
            escapeHTML(project.summary) +
            "</p>" +
            '<ul class="archive-card__stack" aria-label="Tech stack">' +
            stackHtml +
            "</ul>" +
            '<div><a class="accent-link" href="project-detail.html?id=' +
            encodeURIComponent(project.id) +
            '">Read Case Study</a></div>' +
            "</article>"
          );
        })
        .join("");
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        render(btn.dataset.filterCategory);
      });
    });

    // Support initial category via URL query parameter (?category=Data+Analysis)
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    const validCategories = filterButtons.map(function (b) {
      return b.dataset.filterCategory;
    });
    const initialCategory =
      requestedCategory && validCategories.indexOf(requestedCategory) !== -1
        ? requestedCategory
        : "ALL";

    render(initialCategory);
  }

  /* ---------- 6. Dynamic Case Study Detail Page (project-detail.html) ---------- */
  function initProjectDetail() {
    const mount = document.querySelector("[data-project-detail]");
    if (!mount) return;

    const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : null;

    if (!projects) {
      mount.innerHTML =
        '<div class="state-panel" role="alert">' +
        '<h1 class="state-panel__title">Unable to load case study data</h1>' +
        '<p class="state-panel__desc">The dataset js/projects-data.js failed to load. Return to the archive or reload the page.</p>' +
        '<a class="btn-primary" href="projects.html">Back to Projects</a>' +
        "</div>";
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");
    const project = projects.find(function (item) {
      return item.id === projectId;
    });

    // R-27: Explicit error/not-found state for invalid or missing ?id=
    if (!project) {
      document.title = "Case Study Not Found | Darlene Hegan Prawira";
      mount.innerHTML =
        '<div class="state-panel" role="alert">' +
        '<h1 class="state-panel__title">Case study not found</h1>' +
        '<p class="state-panel__desc">The requested project ID is missing or does not exist in the archive. Select a case study from the Projects Archive.</p>' +
        '<a class="btn-primary" href="projects.html">Browse All Projects</a>' +
        "</div>";
      return;
    }

    document.title = project.title + " | Darlene Hegan Prawira";

    const categoriesHtml = project.categories
      .map(function (cat) {
        return '<span class="tag-pill">' + escapeHTML(cat) + "</span>";
      })
      .join("");

    const awardHtml = project.awardBadge
      ? '<span class="award-badge">' + escapeHTML(project.awardBadge) + "</span>"
      : "";

    const ndaHtml = project.ndaProtected
      ? '<aside class="nda-note" aria-label="Confidentiality notice"><strong>NDA Notice:</strong> Corporate logos, internal security vendor names, and unrounded internal work-hour figures are omitted to comply with confidentiality guidelines.</aside>'
      : "";

    mount.innerHTML =
      '<header class="detail-header">' +
      '<div class="archive-card__tags" style="margin-bottom: 16px;">' +
      categoriesHtml +
      awardHtml +
      "</div>" +
      '<h1 class="section-title">' +
      escapeHTML(project.title) +
      "</h1>" +
      '<p class="section-intro">' +
      escapeHTML(project.summary) +
      "</p>" +
      '<div class="detail-meta-bar">' +
      '<div class="detail-meta-box"><p class="detail-meta-box__label">Role</p><p class="detail-meta-box__value">' +
      escapeHTML(project.role) +
      "</p></div>" +
      '<div class="detail-meta-box"><p class="detail-meta-box__label">Year</p><p class="detail-meta-box__value">' +
      escapeHTML(project.year) +
      "</p></div>" +
      '<div class="detail-meta-box"><p class="detail-meta-box__label">Tech Stack</p><p class="detail-meta-box__value">' +
      escapeHTML(project.techStack.join(", ")) +
      "</p></div>" +
      "</div>" +
      "</header>" +
      '<section class="detail-visual" aria-label="Project visual preview">' +
      '<div class="project-visual-top" style="margin-bottom: 16px;">' +
      '<span class="tag-pill">' +
      escapeHTML(project.categories.join(" / ")) +
      "</span>" +
      '<span class="placeholder-label">[PROJECT VISUAL PLACEHOLDER]</span>' +
      "</div>" +
      '<div class="project-visual-body">' +
      '<p class="project-visual-metric">' +
      escapeHTML(project.visualHighlight) +
      "</p>" +
      '<p class="project-visual-caption">' +
      escapeHTML(project.visualCaption) +
      "</p>" +
      "</div>" +
      "</section>" +
      ndaHtml +
      '<section class="case-blocks" aria-label="Case study breakdown">' +
      '<article class="case-block"><p class="case-block__num">01</p><h2 class="case-block__title">Business Problem</h2><p class="case-block__body">' +
      escapeHTML(project.caseStudy.problem) +
      "</p></article>" +
      '<article class="case-block"><p class="case-block__num">02</p><h2 class="case-block__title">Approach &amp; My Role</h2><p class="case-block__body">' +
      escapeHTML(project.caseStudy.approach) +
      "</p></article>" +
      '<article class="case-block"><p class="case-block__num">03</p><h2 class="case-block__title">Key Artifacts / Solution</h2><p class="case-block__body">' +
      escapeHTML(project.caseStudy.artifacts) +
      "</p></article>" +
      '<article class="case-block"><p class="case-block__num">04</p><h2 class="case-block__title">Impact &amp; Results</h2><p class="case-block__body">' +
      escapeHTML(project.caseStudy.impact) +
      "</p></article>" +
      "</section>";
  }

  /* ---------- Initialize ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initScrollSpy();
    initHeroRotator();
    initCopyEmail();
    initProjectsArchive();
    initProjectDetail();
  });
})();
