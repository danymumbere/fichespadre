// FichesPadre — Gestion de l'éditeur de leçons et des 6 sections

export function createEmptyLesson() {
  return {
    id: "lesson_" + Date.now(),
    title: "",
    passage: "",
    template: "standard",
    hook: "",
    text: "",
    point: "",
    application: "",
    activity: "",
    prayer: "",
    updatedAt: new Date().toISOString()
  };
}

export function renderEditorForm(container, lesson) {
  if (!container) return;
  container.innerHTML = `
    <div class="editor-section-card" data-section="hook">
      <label>1. Accroche (Accrocher l'attention)</label>
      <textarea id="lesson-hook" placeholder="Illustration, question ou situation pour introduire le sujet...">${lesson.hook || ""}</textarea>
    </div>
    <div class="editor-section-card" data-section="text">
      <label>2. Texte (Passage biblique étudié)</label>
      <textarea id="lesson-text" placeholder="Collez ou chargez le texte biblique ici...">${lesson.text || ""}</textarea>
    </div>
    <div class="editor-section-card" data-section="point">
      <label>3. Point Unique (La grande vérité centrale)</label>
      <textarea id="lesson-point" placeholder="Résumé en une seule phrase mémorable...">${lesson.point || ""}</textarea>
    </div>
    <div class="editor-section-card" data-section="application">
      <label>4. Application (Mise en pratique concrète)</label>
      <textarea id="lesson-application" placeholder="Comment ce texte change notre vie quotidienne ?">${lesson.application || ""}</textarea>
    </div>
    <div class="editor-section-card" data-section="activity">
      <label>5. Activité (Exercice, jeu ou visuel)</label>
      <textarea id="lesson-activity" placeholder="Description de l'activité pédagogique...">${lesson.activity || ""}</textarea>
    </div>
    <div class="editor-section-card" data-section="prayer">
      <label>6. Prière (Réponse à Dieu)</label>
      <textarea id="lesson-prayer" placeholder="Sujets de prière inspirés par la leçon...">${lesson.prayer || ""}</textarea>
    </div>
  `;
}

export function collectEditorData(currentLesson) {
  return {
    ...currentLesson,
    title: document.getElementById("input-lesson-title")?.value || currentLesson.title || "",
    passage: document.getElementById("input-passage-ref")?.value || currentLesson.passage || "",
    template: document.getElementById("select-template")?.value || currentLesson.template || "standard",
    hook: document.getElementById("lesson-hook")?.value || "",
    text: document.getElementById("lesson-text")?.value || "",
    point: document.getElementById("lesson-point")?.value || "",
    application: document.getElementById("lesson-application")?.value || "",
    activity: document.getElementById("lesson-activity")?.value || "",
    prayer: document.getElementById("lesson-prayer")?.value || "",
    updatedAt: new Date().toISOString()
  };
}
