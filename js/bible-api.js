// FichesPadre — Récupération texte biblique via l'API publique bible-api.com (LSG ou autre)

export async function fetchBiblePassage(reference, translation = "lsg") {
  // Nettoyage de la référence pour l'URL
  const cleanRef = encodeURIComponent(reference.trim());
  // bible-api.com supporte plusieurs traductions ou par défaut
  const url = `https://bible-api.com/${cleanRef}?translation=${translation}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erreur réseau (${response.status}) : Passage introuvable ou invalide.`);
    }
    const data = await response.json();
    return {
      reference: data.reference || reference,
      text: data.text ? data.text.trim() : "",
      translation: data.translation_name || translation,
      verses: data.verses || []
    };
  } catch (error) {
    console.warn("Échec de l'appel API Bible, tentative hors-ligne ou fallback :", error);
    throw error;
  }
}
