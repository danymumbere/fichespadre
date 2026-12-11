// FichesPadre — Rendu HTML et export impression / partage

export function renderLessonHTML(lesson, churchName = "Église") {
  return `
    <div class="print-container">
      <header class="print-header">
        <span class="church-badge">${escapeHTML(churchName)}</span>
        <h1>${escapeHTML(lesson.title || "Sans titre")}</h1>
        <p class="print-ref">Référence : <strong>${escapeHTML(lesson.passage || "Non spécifiée")}</strong></p>
      </header>
      <div class="print-sections">
        <section class="print-section">
          <h2>1. Accroche</h2>
          <div>${formatContent(lesson.hook)}</div>
        </section>
        <section class="print-section">
          <h2>2. Texte biblique</h2>
          <div>${formatContent(lesson.text)}</div>
        </section>
        <section class="print-section">
          <h2>3. Point Unique</h2>
          <div>${formatContent(lesson.point)}</div>
        </section>
        <section class="print-section">
          <h2>4. Application</h2>
          <div>${formatContent(lesson.application)}</div>
        </section>
        <section class="print-section">
          <h2>5. Activité</h2>
          <div>${formatContent(lesson.activity)}</div>
        </section>
        <section class="print-section">
          <h2>6. Prière</h2>
          <div>${formatContent(lesson.prayer)}</div>
        </section>
      </div>
      <footer class="print-footer">
        <p>FichesPadre — Outil de leçons bibliques structurées</p>
      </footer>
    </div>
  `;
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
