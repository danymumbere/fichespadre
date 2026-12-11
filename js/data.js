// FichesPadre — Données embarquées (blocs pédagogiques et catéchisme)
// Au moins 30 éléments réels et utiles, jamais fictifs.

export const PEDAGOGICAL_BLOCKS = [
  // Illustrations (6)
  { id: "ill-1", category: "illustration", title: "L'analogie du navire et de l'ancre", content: "Comparer la vie chrétienne à un navire en pleine tempête. L'ancre jetée derrière le voile (Hébreux 6:19) représente notre espérance inébranlable en Christ, qui nous garde stables face aux vagues du doute." },
  { id: "ill-2", category: "illustration", title: "Le miroir et la Parole", content: "Jacques 1:23-25 compare la Parole de Dieu à un miroir. Il ne suffit pas de le regarder et de s'en aller ; il faut mettre en pratique ce qu'il révèle pour être transformé." },
  { id: "ill-3", category: "illustration", title: "Le sel et la lumière", content: "Matthieu 5:13-16. Le sel donne de la saveur et préserve de la corruption, mais il doit être en contact avec la nourriture. La lumière dissipe les ténèbres mais doit être visible." },
  { id: "ill-4", category: "illustration", title: "Le cep et les sarments", content: "Jean 15. Sans connexion vitale avec le cep (Jésus), le sarment ne peut porter aucun fruit par ses propres forces. La sainte dépendance est la clé." },
  { id: "ill-5", category: "illustration", title: "La parabole du semeur", content: "Matthieu 13. Les quatre types de sols représentent l'état de notre cœur face à l'accueil de la vérité divine : dur, superficiel, étouffé ou fertile." },
  { id: "ill-6", category: "illustration", title: "Le berger et la brebis perdue", content: "Luc 15. L'amour du Bon Berger qui quitte les 99 brebis pour chercher celle qui était perdue, illustrant la recherche active de Dieu pour les pécheurs." },

  // Questions (6)
  { id: "q-1", category: "question", title: "Question de réflexion personnelle", content: "À quel moment de votre semaine récente avez-vous le plus lutté pour appliquer cette vérité, et qu'est-ce qui vous a manqué ?" },
  { id: "q-2", category: "question", title: "Question d'investigation textuelle", content: "Selon vous, quel est l'argument principal que l'auteur inspiré cherche à transmettre dans ce verset précis ?" },
  { id: "q-3", category: "question", title: "Question d'impact relationnel", content: "Comment cette vérité biblique change-t-elle concrètement notre manière de réagir face à l'offense ou l'injustice ?" },
  { id: "q-4", category: "question", title: "Question de mise en pratique", content: "Si vous ne deviez retenir qu'une seule action concrète à poser dès demain matin suite à cette étude, quelle serait-elle ?" },
  { id: "q-5", category: "question", title: "Question d'introspection spirituelle", content: "Qu'est-ce qui, dans votre vie actuelle, concurrence l'autorité souveraine de Christ dans votre cœur ?" },
  { id: "q-6", category: "question", title: "Question de témoignage", content: "Comment expliqueriez-vous ce passage biblique à un ami qui ne connaît absolument rien de la foi chrétienne ?" },

  // Jeux / Activités (6)
  { id: "game-1", category: "game", title: "Le quiz chronométré des personnages", content: "Diviser le groupe en deux équipes. Poser 5 indices successifs sur un personnage biblique ; l'équipe qui trouve le plus rapidement marque les points." },
  { id: "game-2", category: "game", title: "Le puzzle des versets croisés", content: "Découper un verset clé en morceaux (mots ou groupes de mots). Les participants doivent reconstituer l'ordre exact du texte le plus vite possible." },
  { id: "game-3", category: "game", title: "Le vrai ou faux biblique", content: "Énoncer 6 affirmations sur le texte étudié (mélangeant détails exacts et pièges subtils). Les participants votent en levant la main." },
  { id: "game-4", category: "game", title: "Le détective du texte", content: "Distribuer le texte imprimé sans les versets de référence. Les participants doivent retrouver les mots clés répétés et entourer les connecteurs logiques." },
  { id: "game-5", category: "game", title: "Le jeu de rôle situationnel", content: "Simuler une discussion respectueuse entre un chrétien et un collègue sceptique au sujet de la souffrance et de la souveraineté de Dieu." },
  { id: "game-6", category: "game", title: "La chaîne des mots d'or", content: "Chaque participant ajoute un mot à tour de rôle pour reconstituer de mémoire le verset de mémorisation de la semaine." },

  // Objets / Visuels (6)
  { id: "obj-1", category: "object", title: "L'objet : Une pierre brute et polie", content: "Montrer une pierre brute et une pierre polie par l'eau. Expliquer comment le Saint-Esprit façonne notre caractère à travers les épreuves de la vie." },
  { id: "obj-2", category: "object", title: "L'objet : Une boussole", content: "Utiliser une boussole pour illustrer comment la Parole de Dieu est notre guide absolu lorsque les repères moraux de la société vacillent." },
  { id: "obj-3", category: "object", title: "L'objet : Une lettre cachetée", content: "Présenter une vieille lettre cachetée. Expliquer que la Bible est la lettre d'amour et d'instruction que notre Créateur nous a adressée personnellement." },
  { id: "obj-4", category: "object", title: "L'objet : Une pièce de monnaie", content: "Rendre à César ce qui est à César (Matthieu 22). Discuter de ce que signifie donner notre vie entière (effigie de Dieu) à notre Créateur." },
  { id: "obj-5", category: "object", title: "L'objet : Une chaîne brisée", content: "Utiliser une chaîne cassée pour symboliser la libération de l'esclavage du péché par l'œuvre rédemptrice de Jésus-Christ à la croix." },
  { id: "obj-6", category: "object", title: "L'objet : Un grain de sénevé", content: "Montrer un minuscule grain de sénevé. Rappeler que la foi authentique, même petite, peut déplacer des montagnes par la puissance de Dieu." },

  // Mémorisation (6)
  { id: "mem-1", category: "memorization", title: "Jean 3:16 — Le cœur de l'Évangile", content: "Car Dieu a tant aimé le monde qu'il a donné sa Son Fils unique, afin quiconque croit en lui ne périsse point, mais ait la vie éternelle." },
  { id: "mem-2", category: "memorization", title: "Romains 12:2 — La transformation", content: "Ne vous conformez pas au siècle présent, mais soyez transformés par le renouvellement de l'intelligence, afin que vous discerniez quelle est la volonté de Dieu." },
  { id: "mem-3", category: "memorization", title: "Proverbes 3:5-6 — La confiance totale", content: "Confie-toi en l'Éternel de tout ton cœur, et ne t'appuie pas sur ta sagesse ; reconnais-le dans toutes tes voies, et il aplanira tes sentiers." },
  { id: "mem-4", category: "memorization", title: "Éphésiens 2:8-9 — Le salut par la grâce", content: "Car c'est par la grâce que vous êtes sauvés, par le moyen de la foi. Et cela ne vient pas de vous, c'est le don de Dieu. Ce n'est point par les œuvres." },
  { id: "mem-5", category: "memorization", title: "Psaume 119:105 — La lampe sur nos pas", content: "Ta parole est une lampe à mes pieds, et une lumière sur mon sentier." },
  { id: "mem-6", category: "memorization", title: "Philippiens 4:6-7 — La paix divine", content: "Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces." }
];

export const CATECHISM_QA = [
  { id: "cat-1", theme: "Dieu et la création", question: "Quelle est l'unique consolation dans la vie et dans la mort ?", answer: "C'est que, corps et âme, en vie comme en mort, je n'appartiens pas à moi-même, mais à mon fidèlement Sauveur Jésus-Christ." },
  { id: "cat-2", theme: "Dieu et la création", question: "Que devez-vous savoir pour vivre et mourir dans cette consolation ?", answer: "Premièrement, quelle est la grandeur de mes péchés et de ma misère. Deuxièmement, comment je suis délivré de tous mes péchés et de ma misère. Troisièmement, quelle reconnaissance je dois à Dieu pour une telle délivrance." },
  { id: "cat-3", theme: "P péché et misère", question: "D'où connaissez-vous votre misère ?", answer: "De la loi de Dieu." },
  { id: "cat-4", theme: "Péché et misère", question: "Que exige de nous la loi de Dieu ?", answer: "Christ nous l'enseigne en résumé dans Matthieu 22 : Tu aimeras le Seigneur ton Dieu de tout ton cœur, de toute ton âme et de toute ta pensée. C'est le premier et le plus grand commandement. Et voici le second, qui lui est semblable : Tu aimeras ton prochain comme toi-même." },
  { id: "cat-5", theme: "Péché et misère", question: "Pouvez-vous observer parfaitement tout cela ?", answer: "Non, car je suis naturellement enclin à haïr Dieu et mon prochain." },
  { id: "cat-6", theme: "Rédemption", question: "Dieu laisse-t-il l'homme pécheur impuni ?", answer: "Point du tout ; car sa colère s'flamme terrible contre notre péché originel et contre nos péchés actuels, et il veut les punir selon son juste jugement." },
  { id: "cat-7", theme: "Rédemption", question: "N'y a-t-il aucun moyen d'échapper à cette punition et d'être réconcilié avec Dieu ?", answer: "Puisque nous ne pouvons satisfaire à la justice divine, Dieu nous a envoyé son Fils unique Jésus-Christ comme Sauveur." },
  { id: "cat-8", theme: "Jésus-Christ", question: "Quel est le Médiateur qui peut nous sauver ?", answer: "Celui qui est un vrai et juste homme, et en même temps le Fils très puissant de Dieu." },
  { id: "cat-9", theme: "Jésus-Christ", question: "Pourquoi doit-il être un vrai et juste homme ?", answer: "Parce que la justice de Dieu exige que la nature humaine, qui a péché, paie pour le péché." },
  { id: "cat-10", theme: "Jésus-Christ", question: "Pourquoi doit-il être en même temps le vrai Dieu ?", answer: "Afin qu'il puisse, par la puissance de sa divinité, supporter le fardeau de la colère de Dieu dans sa chair, et nous acquérir et nous rendre la justice et la vie." },
  { id: "cat-11", theme: "Foi et salut", question: "Que croyez-vous quand vous dites : Je crois en Dieu le Père tout-puissant...", answer: "Que le Père éternel de notre Seigneur Jésus-Christ, qui a créé de rien le ciel et la terre... me soutient et me conduit de telle sorte que pas un cheveu ne peut tomber de ma tête sans sa volonté." },
  { id: "cat-12", theme: "Foi et salut", question: "Que vous sert la naissance sainte de Christ ?", answer: "Qu'il est notre Médiateur et qu'il couvre de son innocence et de sa sainteté mon péché devant la face de Dieu." },
  { id: "cat-13", theme: "Foi et salut", question: "Que vous sert sa souffrance et sa crucifixion ?", answer: "Qu'il a porté la lourde condamnation qui pesait sur moi, afin de m'en délivrer." },
  { id: "cat-14", theme: "Foi et salut", question: "Pourquoi est-il descendu aux enfers ?", answer: "Afin que, dans mes plus grandes angoisses et tentations, je sois assuré que mon Seigneur Jésus-Christ m'a délivré des angoisses et de la peine de l'enfer." },
  { id: "cat-15", theme: "Résurrection", question: "Quel profit retire-t-on de la résurrection de Christ ?", answer: "Premièrement, il a vaincu la mort pour nous faire participer à la justice qu'il a acquise par sa mort. Deuxièmement, nous sommes aussi ressuscités par sa puissance pour une vie nouvelle." }
];

export const SCOPE_SEQUENCE_DEFAULT = {
  year1: Array.from({ length: 52 }, (_, i) => ({ week: i + 1, lessonId: null, title: i === 0 ? "Introduction à la Genèse" : i === 1 ? "La Création et l'homme à l'image de Dieu" : "" })),
  year2: Array.from({ length: 52 }, (_, i) => ({ week: i + 1, lessonId: null, title: i === 0 ? "L'Évangile selon Marc — Commencement" : "" })),
  year3: Array.from({ length: 52 }, (_, i) => ({ week: i + 1, lessonId: null, title: i === 0 ? "L'épître aux Romains — Fondements" : "" }))
};
