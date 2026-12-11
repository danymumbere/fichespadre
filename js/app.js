// FichesPadre — Application principale, routage, écouteurs d'événements et logique UI

import { PEDAGOGICAL_BLOCKS, CATECHISM_QA, SCOPE_SEQUENCE_DEFAULT } from "./data.js";
import { dbPut, dbGet, dbGetAll } from "./storage.js";
import { fetchBiblePassage } from "./bible-api.js";
import { renderLessonHTML } from "./renderer.js";
import { createEmptyLesson, renderEditorForm, collectEditorData } from "./editor.js";

let currentLesson = createEmptyLesson();
let saveTimeout = null;
let currentProjectorStep = 0;
const projectorSections = ["hook", "text", "point", "application", "activity", "prayer"];

document.addEventListener("DOMContentLoaded", async () => {
  initNavigation();
  initDashboard();
  initEditor();
  initLibrary();
  initScope();
  initSettings();
  initProjector();
  initCatechism();
  initPortability();
  initPrint();

  // Charger la dernière leçon ou en créer une
  const lessons = await dbGetAll("lessons");
  if (lessons.length > 0) {
    lessons.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    currentLesson = lessons[0];
  } else {
    await dbPut("lessons", currentLesson);
  }
  updateDashboardUI(lessons);
});

function initNavigation() {
  const navMap = {
    "nav-dashboard": "dashboard",
    "nav-editor": "editor",
    "nav-library": "library",
    "nav-scope": "scope",
    "nav-settings": "settings"
  };

  Object.entries(navMap).forEach(([btnId, pageId]) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => switchPage(pageId));
    }
  });
}

function switchPage(pageId) {
  document.querySelectorAll(".page-view").forEach(p => p.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
  const activeBtn = document.getElementById(`nav-${pageId}`);
  if (activeBtn) activeBtn.classList.add("active");

  if (pageId === "dashboard") refreshDashboard();
  if (pageId === "scope") renderScopeWeeks();
}

async function initDashboard() {
  const btnNew = document.getElementById("btn-new-lesson");
  if (btnNew) {
    btnNew.addEventListener("click", async () => {
      currentLesson = createEmptyLesson();
      await dbPut("lessons", currentLesson);
      loadLessonIntoUI(currentLesson);
      switchPage("editor");
    });
  }

  const btnContinue = document.getElementById("btn-continue-lesson");
  if (btnContinue) {
    btnContinue.addEventListener("click", () => {
      loadLessonIntoUI(currentLesson);
      switchPage("editor");
    });
  }
}

async function refreshDashboard() {
  const lessons = await dbGetAll("lessons");
  lessons.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  if (lessons.length > 0) currentLesson = lessons[0];
  updateDashboardUI(lessons);
}

function updateDashboardUI(lessons) {
  const list = document.getElementById("list-recent-lessons");
  if (!list) return;
  list.innerHTML = "";
  lessons.slice(0, 5).forEach(l => {
    const li = document.createElement("li");
    li.className = "recent-item";
    li.innerHTML = `
      <div>
        <strong>${escapeHTML(l.title || "Sans titre")}</strong>
        <span class="recent-ref">${escapeHTML(l.passage || "Pas de référence")}</span>
      </div>
      <button class="btn-sm">Ouvrir</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      currentLesson = l;
      loadLessonIntoUI(l);
      switchPage("editor");
    });
    list.appendChild(li);
  });
}

function initEditor() {
  const editorContainer = document.getElementById("div-editor-sections");
  renderEditorForm(editorContainer, currentLesson);

  const titleInput = document.getElementById("input-lesson-title");
  const passageInput = document.getElementById("input-passage-ref");
  const templateSelect = document.getElementById("select-template");

  if (titleInput) titleInput.value = currentLesson.title || "";
  if (passageInput) passageInput.value = currentLesson.passage || "";
  if (templateSelect) templateSelect.value = currentLesson.template || "standard";

  const triggerAutoSave = () => {
    currentLesson = collectEditorData(currentLesson);
    setSaveStatus("En cours...");
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(async () => {
      await dbPut("lessons", currentLesson);
      setSaveStatus("Sauvegardé");
    }, 800);
  };

  if (titleInput) titleInput.addEventListener("input", triggerAutoSave);
  if (passageInput) passageInput.addEventListener("input", triggerAutoSave);
  if (templateSelect) templateSelect.addEventListener("change", triggerAutoSave);

  setTimeout(() => {
    ["hook", "text", "point", "application", "activity", "prayer"].forEach(sec => {
      const el = document.getElementById(`lesson-${sec}`);
      if (el) el.addEventListener("input", triggerAutoSave);
    });
  }, 100);

  // Bouton charger texte Bible
  const btnFetch = document.getElementById("btn-fetch-passage");
  if (btnFetch) {
    btnFetch.addEventListener("click", async () => {
      const ref = document.getElementById("input-passage-ref")?.value;
      if (!ref) {
        alert("Veuillez entrer une référence biblique valide.");
        return;
      }
      setSaveStatus("Chargement Bible...");
      try {
        const translation = (await dbGet("settings", "translation"))?.value || "lsg";
        const result = await fetchBiblePassage(ref, translation);
        const textEl = document.getElementById("lesson-text");
        if (textEl) {
          textEl.value = result.text;
          triggerAutoSave();
        }
        const titleEl = document.getElementById("input-lesson-title");
        if (titleEl && !titleEl.value) {
          titleEl.value = `Leçon sur ${result.reference}`;
          triggerAutoSave();
        }
        setSaveStatus("Sauvegardé");
      } catch (err) {
        console.error(err);
        alert("Erreur lors du chargement du passage biblique. Vérifiez votre connexion ou la référence.");
        setSaveStatus("Erreur");
      }
    });
  }
}

function loadLessonIntoUI(l) {
  currentLesson = l;
  const titleInput = document.getElementById("input-lesson-title");
  const passageInput = document.getElementById("input-passage-ref");
  const templateSelect = document.getElementById("select-template");

  if (titleInput) titleInput.value = l.title || "";
  if (passageInput) passageInput.value = l.passage || "";
  if (templateSelect) templateSelect.value = l.template || "standard";

  const editorContainer = document.getElementById("div-editor-sections");
  renderEditorForm(editorContainer, l);

  setTimeout(() => {
    ["hook", "text", "point", "application", "activity", "prayer"].forEach(sec => {
      const el = document.getElementById(`lesson-${sec}`);
      if (el) {
        el.value = l[sec] || "";
        el.addEventListener("input", () => {
          currentLesson = collectEditorData(currentLesson);
          setSaveStatus("En cours...");
          clearTimeout(saveTimeout);
          saveTimeout = setTimeout(async () => {
            await dbPut("lessons", currentLesson);
            setSaveStatus("Sauvegardé");
          }, 800);
        });
      }
    });
  }, 100);
}

function setSaveStatus(status) {
  const indicator = document.getElementById("indicator-save-status");
  if (indicator) indicator.textContent = status;
}

function initLibrary() {
  const searchInput = document.getElementById("input-block-search");
  const catSelect = document.getElementById("select-block-category");
  const listEl = document.getElementById("list-blocks");

  const renderBlocks = (filter = "", cat = "all") => {
    if (!listEl) return;
    listEl.innerHTML = "";
    const filtered = PEDAGOGICAL_BLOCKS.filter(b => {
      const matchesText = b.title.toLowerCase().includes(filter.toLowerCase()) || b.content.toLowerCase().includes(filter.toLowerCase());
      const matchesCat = cat === "all" || b.category === cat;
      return matchesText && matchesCat;
    });

    filtered.forEach(b => {
      const li = document.createElement("li");
      li.className = "block-item";
      li.innerHTML = `
        <div class="block-info">
          <span class="badge-cat">${b.category}</span>
          <strong>${escapeHTML(b.title)}</strong>
          <p>${escapeHTML(b.content)}</p>
        </div>
        <button class="btn-sm">Insérer</button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        // Insérer dans la section active ou la première section active
        const activeTextarea = document.activeElement.tagName === "TEXTAREA" ? document.activeElement : document.getElementById("lesson-hook");
        if (activeTextarea) {
          const start = activeTextarea.selectionStart;
          const end = activeTextarea.selectionEnd;
          const val = activeTextarea.value;
          activeTextarea.value = val.substring(0, start) + `\n[${b.title}] : ${b.content}\n` + val.substring(end);
          currentLesson = collectEditorData(currentLesson);
          dbPut("lessons", currentLesson);
          switchPage("editor");
        } else {
          alert("Veuillez cliquer dans un champ de l'éditeur avant d'insérer un bloc.");
        }
      });
      listEl.appendChild(li);
    });
  };

  renderBlocks();

  if (searchInput) searchInput.addEventListener("input", (e) => renderBlocks(e.target.value, catSelect?.value || "all"));
  if (catSelect) catSelect.addEventListener("change", (e) => renderBlocks(searchInput?.value || "", e.target.value));

  const btnAddBlock = document.getElementById("btn-add-block");
  if (btnAddBlock) btnAddBlock.addEventListener("click", () => switchPage("library"));
}

function initScope() {
  const yearSelect = document.getElementById("select-scope-year");
  if (yearSelect) {
    yearSelect.addEventListener("change", () => renderScopeWeeks());
  }
}

async function renderScopeWeeks() {
  const yearSelect = document.getElementById("select-scope-year");
  const yearKey = yearSelect ? `year${yearSelect.value}` : "year1";
  let scopeData = await dbGet("scope", yearKey);
  if (!scopeData) {
    scopeData = { year: yearKey, weeks: SCOPE_SEQUENCE_DEFAULT[yearKey] };
    await dbPut("scope", scopeData);
  }

  const listEl = document.getElementById("list-scope-weeks");
  if (!listEl) return;
  listEl.innerHTML = "";

  const weeks = scopeData.weeks || SCOPE_SEQUENCE_DEFAULT[yearKey];
  weeks.forEach((w, index) => {
    const li = document.createElement("li");
    li.className = "scope-week-item";
    li.innerHTML = `
      <span class="week-num">S${w.week}</span>
      <input type="text" value="${escapeHTML(w.title || "")}" data-week="${index}" placeholder="Titre de la leçon pour cette semaine..." />
    `;
    const input = li.querySelector("input");
    input.addEventListener("input", async (e) => {
      weeks[index].title = e.target.value;
      await dbPut("scope", { year: yearKey, weeks });
    });
    listEl.appendChild(li);
  });
}

function initSettings() {
  const darkModeToggle = document.getElementById("toggle-dark-mode");
  if (darkModeToggle) {
    const isDark = localStorage.getItem("darkMode") === "true";
    darkModeToggle.checked = isDark;
    if (isDark) document.body.classList.add("dark-mode");

    darkModeToggle.addEventListener("change", (e) => {
      const checked = e.target.checked;
      localStorage.setItem("darkMode", checked);
      document.body.classList.toggle("dark-mode", checked);
    });
  }

  const translationSelect = document.getElementById("select-default-translation");
  if (translationSelect) {
    dbGet("settings", "translation").then(res => {
      if (res) translationSelect.value = res.value;
    });
    translationSelect.addEventListener("change", async (e) => {
      await dbPut("settings", { key: "translation", value: e.target.value });
    });
  }

  const churchInput = document.getElementById("input-church-name");
  if (churchInput) {
    dbGet("settings", "churchName").then(res => {
      if (res) churchInput.value = res.value;
    });
    churchInput.addEventListener("input", async (e) => {
      await dbPut("settings", { key: "churchName", value: e.target.value });
    });
  }
}

function initProjector() {
  const btnOpen = document.getElementById("btn-open-projector");
  const btnExit = document.getElementById("btn-exit-projector");
  const btnPrev = document.getElementById("btn-prev-step");
  const btnNext = document.getElementById("btn-next-step");

  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      currentProjectorStep = 0;
      document.getElementById("page-projector")?.classList.add("active");
      renderProjectorStep();
    });
  }

  if (btnExit) {
    btnExit.addEventListener("click", () => {
      document.getElementById("page-projector")?.classList.remove("active");
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentProjectorStep > 0) {
        currentProjectorStep--;
        renderProjectorStep();
      }
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (currentProjectorStep < projectorSections.length - 1) {
        currentProjectorStep++;
        renderProjectorStep();
      }
    });
  }
}

function renderProjectorStep() {
  const container = document.getElementById("projector-content");
  if (!container) return;
  const secKey = projectorSections[currentProjectorStep];
  const titles = {
    hook: "1. Accroche",
    text: "2. Texte biblique",
    point: "3. Point Unique",
    application: "4. Application",
    activity: "5. Activité",
    prayer: "6. Prière"
  };

  container.innerHTML = `
    <span class="proj-badge">${titles[secKey]}</span>
    <h2>${escapeHTML(currentLesson.title || "Leçon")}</h2>
    <div class="proj-text">${formatContent(currentLesson[secKey])}</div>
  `;
}

function initCatechism() {
  const btnCatechism = document.getElementById("btn-catechism");
  const modal = document.getElementById("modal-catechism");

  if (btnCatechism && modal) {
    btnCatechism.addEventListener("click", () => {
      modal.classList.toggle("open");
      renderCatechismList(modal);
    });
  }
}

function renderCatechismList(modal) {
  modal.innerHTML = `
    <div class="modal-header">
      <h3>📖 Catéchisme (Heidelberg / Westminster simplifié)</h3>
      <button class="btn-close">&times;</button>
    </div>
    <div class="modal-body">
      <input type="text" id="input-cat-search" placeholder="Rechercher une question..." />
      <ul class="cat-list">
        ${CATECHISM_QA.map(q => `
          <li class="cat-item">
            <strong>${escapeHTML(q.question)}</strong>
            <p>${escapeHTML(q.answer)}</p>
            <button class="btn-sm btn-copy" data-q="${escapeHTML(q.question)}" data-a="${escapeHTML(q.answer)}">Copier</button>
          </li>
        `).join("")}
      </ul>
    </div>
  `;

  modal.querySelector(".btn-close").addEventListener("click", () => modal.classList.remove("open"));

  modal.querySelectorAll(".btn-copy").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const text = `${e.target.dataset.q}\nR/ ${e.target.dataset.a}`;
      navigator.clipboard.writeText(text);
      alert("Copié dans le presse-papier !");
    });
  });
}

function initPortability() {
  const btnExport = document.getElementById("btn-export-data");
  if (btnExport) {
    btnExport.addEventListener("click", async () => {
      const lessons = await dbGetAll("lessons");
      const data = { lessons, exportedAt: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `fichespadre-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    });
  }

  const btnImport = document.getElementById("btn-import-data");
  if (btnImport) {
    btnImport.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (data.lessons && Array.isArray(data.lessons)) {
          for (const l of data.lessons) {
            await dbPut("lessons", l);
          }
          alert("Import réussi !");
          refreshDashboard();
        } else {
          alert("Format de fichier invalide.");
        }
      } catch (err) {
        console.error(err);
        alert("Erreur lors de l'import du fichier.");
      }
    });
  }
}

function initPrint() {
  const btnPrint = document.getElementById("btn-print-lesson");
  if (btnPrint) {
    btnPrint.addEventListener("click", async () => {
      const churchName = (await dbGet("settings", "churchName"))?.value || "Église";
      const printArea = document.getElementById("print-area") || document.createElement("div");
      printArea.id = "print-area";
      printArea.innerHTML = renderLessonHTML(currentLesson, churchName);
      if (!document.getElementById("print-area")) document.body.appendChild(printArea);
      window.print();
    });
  }
}

function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

function formatContent(text) {
  if (!text) return "<p class='empty-placeholder'>Non renseigné</p>";
  return text.split("\n").map(line => `<p>${escapeHTML(line)}</p>`).join("");
}
