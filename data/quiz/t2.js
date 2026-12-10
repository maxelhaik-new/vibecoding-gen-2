// T2 — Prompt engineering
// Identifiants retirés, à ne jamais réutiliser : t2-05 (2026-12-09, remplacée par t2-33).
export default [
  {
    id: 't2-01', difficulty: 1,
    text: "Dans un prompt, à quoi servent les critères de validation ?",
    options: [
      "À indiquer à l'IA comment vérifier que le résultat attendu est atteint",
      "À fixer le nombre maximal de mots que l'IA peut utiliser dans sa réponse",
      "À choisir le modèle d'IA qui traitera la demande parmi ceux disponibles",
      "À lister les fichiers du projet que l'IA n'a pas le droit de lire"
    ],
    correctAnswer: 0,
    explanation: "Des critères précis (« le formulaire refuse un e-mail sans @ ») disent à l'IA quand le travail est terminé et vous permettent de tester le résultat objectivement.",
    glossary: 'Prompt engineering'
  },
  {
    id: 't2-02', difficulty: 2,
    text: "Lequel de ces exemples est un critère de validation exploitable ?",
    options: [
      "« Fais une page d'accueil vraiment réussie et agréable à utiliser. »",
      "« Après l'inscription, l'utilisateur arrive sur son tableau de bord. »",
      "« Utilise toutes les bonnes pratiques que tu connais sur le sujet. »",
      "« Prends ton temps et réfléchis bien avant de proposer une solution. »"
    ],
    correctAnswer: 1,
    explanation: "Un critère exploitable est observable et vérifiable par un test. « Réussie » ou « bonnes pratiques » ne permettent pas de savoir si le résultat est atteint.",
    glossary: 'Critère de validation'
  },
  {
    id: 't2-03', difficulty: 2,
    text: "Pour une simple correction de texte, l'IA a modifié douze fichiers. Que fallait-il ajouter au prompt ?",
    options: [
      "Une demande de politesse pour que l'IA soit plus attentive à la consigne",
      "Le nom du modèle d'IA le plus récent disponible au moment de la demande",
      "Une limite de périmètre : quel fichier modifier et ce qu'il ne faut pas toucher",
      "La liste complète de toutes les fonctionnalités prévues pour l'application"
    ],
    correctAnswer: 2,
    explanation: "Sans limite explicite, l'IA peut élargir le périmètre. Préciser l'endroit à modifier et ce qui doit rester intact évite les changements non désirés.",
    glossary: 'Périmètre (scope)'
  },
  {
    id: 't2-04', difficulty: 1,
    text: "Pourquoi décrire le contexte de l'application (public, objectif) dans un prompt ?",
    options: [
      "Pour que l'IA puisse facturer le projet au bon client",
      "Pour que l'IA enregistre l'application dans un annuaire public",
      "Parce que l'IA refuse toute demande qui ne précise pas de public",
      "Pour que l'IA adapte ses choix à l'usage réel de l'application"
    ],
    correctAnswer: 3,
    explanation: "Le contexte oriente les choix de l'IA : vocabulaire, niveau de détail, ergonomie, priorités. Une même demande donnera un meilleur résultat si l'IA sait à qui s'adresse l'application.",
    glossary: 'Cadrage'
  },
  {
    id: 't2-06', difficulty: 1,
    text: "Le prompt « Rends la page plus jolie » donne un résultat décevant. Comment l'améliorer ?",
    options: [
      "Répéter la même demande en majuscules pour insister sur son importance",
      "Préciser ce qui ne va pas et l'effet visuel attendu, avec un exemple si possible",
      "Demander à l'IA de choisir seule le nouveau style et de l'appliquer à toutes les pages du site",
      "Supprimer la page et demander à l'IA de recommencer le projet depuis le début"
    ],
    correctAnswer: 1,
    explanation: "« Jolie » est subjectif. Décrire le problème (textes trop serrés, couleurs ternes) et l'attendu (style, référence visuelle) donne à l'IA une cible claire.",
  },
  {
    id: 't2-07', difficulty: 2,
    text: "Quel est l'intérêt de donner à l'IA un exemple du format de réponse attendu ?",
    options: [
      "Il permet à l'IA de répondre sans lire le reste de la demande",
      "Il remplace les contraintes techniques du prompt, devenues inutiles",
      "Il montre concrètement le résultat voulu et réduit les interprétations",
      "Il oblige l'IA à recopier l'exemple mot pour mot dans le projet"
    ],
    correctAnswer: 2,
    explanation: "Un exemple concret (structure de données, ton d'un texte, présentation d'une carte) est souvent plus clair qu'une longue description et guide l'IA vers le format voulu.",
    glossary: 'Prompting'
  },
  {
    id: 't2-08', difficulty: 2,
    text: "Après une modification, une fonctionnalité qui marchait ne fonctionne plus. Comment appelle-t-on ce problème ?",
    options: [
      "Une hallucination",
      "Une refactorisation",
      "Une dépréciation",
      "Une régression"
    ],
    correctAnswer: 3,
    explanation: "Une régression est le retour d'un défaut sur une partie qui fonctionnait. Tester les fonctionnalités clés après chaque changement permet de la repérer tôt.",
    glossary: 'Régression'
  },
  {
    id: 't2-09', difficulty: 2,
    text: "L'IA a échoué trois fois à corriger le même bug avec la même demande. Quelle stratégie adopter ?",
    options: [
      "Changer d'approche : plus de contexte, problème découpé ou retour à une version stable",
      "Renvoyer exactement la même demande, mot pour mot, jusqu'à ce que la correction fonctionne",
      "Ignorer le bug et continuer à ajouter de nouvelles fonctionnalités par-dessus",
      "Mettre l'application en ligne pour voir si le bug disparaît en production"
    ],
    correctAnswer: 0,
    explanation: "Répéter la même demande produit souvent la même erreur. Il faut changer quelque chose : informations sur la cause, problème découpé, nouvelle session ou retour à une version qui fonctionnait.",
    glossary: 'Itération'
  },
  {
    id: 't2-10', difficulty: 1,
    text: "Une erreur s'affiche. Que transmettre en priorité à l'IA ?",
    options: [
      "Votre impression générale sur la qualité de tout le code produit jusqu'ici par l'IA",
      "Le message d'erreur exact, copié en entier, et l'action qui l'a provoqué",
      "Le nom de l'hébergeur et la date de création du projet",
      "Uniquement le mot « erreur », pour laisser l'IA chercher seule"
    ],
    correctAnswer: 1,
    explanation: "Le texte exact de l'erreur et le geste qui la déclenche orientent directement l'IA vers la cause. Une description vague l'oblige à deviner.",
    glossary: "Logs d'erreur"
  },
  {
    id: 't2-11', difficulty: 2,
    text: "Avant de lancer une refonte importante de l'application, quel réflexe adopter ?",
    options: [
      "Supprimer les anciennes versions pour éviter toute confusion",
      "Désactiver les tests pour accélérer la refonte",
      "Enregistrer la version qui fonctionne pour pouvoir y revenir",
      "Mettre l'application hors ligne pendant toute la durée du travail"
    ],
    correctAnswer: 2,
    explanation: "Un point de sauvegarde (commit) avant un gros changement garantit un retour possible à un état stable si la refonte tourne mal.",
    glossary: 'Commit'
  },
  {
    id: 't2-12', difficulty: 2,
    text: "Pourquoi demander à l'IA de poser ses questions avant de commencer à coder ?",
    options: [
      "Pour réduire le nombre de tokens facturés pendant le projet",
      "Pour que l'IA puisse refuser les demandes trop complexes",
      "Pour que l'IA ait le temps de télécharger toutes les librairies nécessaires au projet",
      "Pour lever les ambiguïtés de la demande avant qu'elles deviennent du code"
    ],
    correctAnswer: 3,
    explanation: "Une ambiguïté levée avant le code évite une mauvaise implémentation à corriger ensuite. Les questions de l'IA révèlent aussi ce que votre demande ne précisait pas.",
  },
  {
    id: 't2-13', difficulty: 1,
    text: "Quel est le rôle d'une user story du type « En tant que…, je veux…, afin de… » ?",
    options: [
      "Exprimer un besoin du point de vue de l'utilisateur et son objectif",
      "Décrire l'architecture technique de la base de données du projet",
      "Raconter l'historique de création de l'entreprise aux utilisateurs",
      "Lister les erreurs rencontrées pendant le développement du projet"
    ],
    correctAnswer: 0,
    explanation: "Une user story formule un besoin : qui, quoi, pourquoi. Elle aide à prioriser les fonctionnalités et à rédiger des prompts centrés sur l'usage.",
    glossary: 'User story'
  },
  {
    id: 't2-14', difficulty: 2,
    text: "Lors du cadrage, comment prioriser les fonctionnalités d'une première version ?",
    options: [
      "Selon leur ordre d'apparition dans le brief, sans autre critère",
      "Selon leur importance dans les scénarios d'usage des utilisateurs cibles",
      "En commençant par les fonctionnalités les plus faciles à générer",
      "En reprenant les fonctionnalités de l'application concurrente la plus connue"
    ],
    correctAnswer: 1,
    explanation: "Une première version doit couvrir les scénarios d'usage essentiels. On classe les besoins selon la valeur qu'ils apportent aux utilisateurs visés.",
    glossary: 'MVP (Minimum Viable Product)'
  },
  {
    id: 't2-15', difficulty: 2,
    text: "Pourquoi formaliser les contraintes du projet (budget, délai, outils imposés) dès le cadrage ?",
    options: [
      "Parce que l'hébergeur les exige pour accepter la mise en ligne",
      "Parce que l'IA ne peut pas générer de code sans connaître le budget",
      "Pour que les choix techniques proposés par l'IA restent réalistes",
      "Pour les afficher aux utilisateurs sur la page d'accueil"
    ],
    correctAnswer: 2,
    explanation: "Des contraintes explicites (gratuit, mobile d'abord, pas de nouvelle dépendance) évitent à l'IA de proposer une solution impossible à tenir dans votre cadre.",
    glossary: 'Cadrage'
  },
  {
    id: 't2-16', difficulty: 2,
    text: "Pourquoi représenter le parcours utilisateur par un schéma avant de prompter ?",
    options: [
      "Parce que l'IA ne lit que des images et ignore les textes",
      "Parce que le schéma remplace les tests de l'application",
      "Parce qu'un schéma est obligatoire pour obtenir un nom de domaine auprès d'un registraire",
      "Pour vérifier que les étapes s'enchaînent sans rupture avant de coder"
    ],
    correctAnswer: 3,
    explanation: "Un schéma rend visibles les étapes, les embranchements et les impasses. Il sert ensuite de base claire aux prompts de chaque écran.",
    glossary: 'User flow'
  },
  {
    id: 't2-17', difficulty: 3,
    text: "Lequel de ces prompts est le mieux construit pour ajouter une fonctionnalité ?",
    options: [
      "« Ajoute un filtre par statut sur la liste des tâches. Ne touche pas au formulaire. Test : seules les tâches “Terminé” s'affichent. »",
      "« Ajoute des filtres partout où c'est utile dans l'application, avec la meilleure ergonomie possible pour tous les types d'utilisateurs. »",
      "« Tu es le meilleur développeur au monde. Améliore la liste des tâches comme tu le juges bon et sans limite. »",
      "« Liste des tâches : filtres. Merci de faire vite, c'est urgent pour la démonstration de demain matin. »"
    ],
    correctAnswer: 0,
    explanation: "Le bon prompt précise la tâche, le périmètre à ne pas toucher et un critère de test. Les autres sont vagues ou laissent l'IA décider seule de l'étendue du travail.",
    glossary: 'Prompt engineering'
  },
  {
    id: 't2-18', difficulty: 2,
    text: "À quoi sert l'indication d'un rôle (« Tu es un développeur expert en accessibilité ») dans un prompt ?",
    options: [
      "À donner à l'IA des droits supplémentaires sur les fichiers du projet",
      "À orienter le point de vue et le niveau d'exigence de la réponse",
      "À remplacer la description de la tâche à réaliser",
      "À garantir que la réponse sera exempte de toute erreur"
    ],
    correctAnswer: 1,
    explanation: "Le rôle cadre l'angle de la réponse (priorités, vocabulaire, exigences). Il complète la tâche et les contraintes mais ne les remplace pas.",
  },
  {
    id: 't2-19', difficulty: 2,
    text: "La conversation dure depuis des heures et l'IA se contredit. Que faire ?",
    options: [
      "Continuer dans la même conversation en ajoutant des points d'exclamation",
      "Supprimer le projet et recommencer depuis une page blanche",
      "Ouvrir une nouvelle session avec un résumé clair de l'état et de l'objectif",
      "Demander à l'IA d'oublier tout ce qui a été dit, puis continuer"
    ],
    correctAnswer: 2,
    explanation: "Une conversation trop longue sature le contexte. Repartir d'une session propre avec un résumé ciblé redonne à l'IA une vision claire.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't2-20', difficulty: 2,
    text: "Pour qu'un bug soit corrigé efficacement, quelle information aide le plus l'IA à le reproduire ?",
    options: [
      "Le nombre de fois où vous avez déjà rencontré un bug dans le projet",
      "Le nom de la personne qui a découvert le bug en premier",
      "La date à laquelle la fonctionnalité concernée a été ajoutée",
      "Les étapes précises qui mènent au bug, dans l'ordre"
    ],
    correctAnswer: 3,
    explanation: "Les étapes de reproduction permettent à l'IA (ou à vous) de déclencher le bug à volonté, donc de vérifier que la correction fonctionne.",
  },
  {
    id: 't2-21', difficulty: 3,
    text: "L'origine d'un bug reste introuvable. Quelle demande à l'IA est la plus utile ?",
    options: [
      "Ajouter des messages de log temporaires pour suivre l'exécution pas à pas",
      "Réécrire entièrement le fichier concerné dans un autre langage de programmation",
      "Supprimer la fonctionnalité concernée de l'application",
      "Changer la couleur des boutons pour voir si le bug disparaît"
    ],
    correctAnswer: 0,
    explanation: "Des logs placés aux étapes clés montrent où le comportement diverge de l'attendu. On les retire une fois la cause trouvée.",
    glossary: "Logs d'erreur"
  },
  {
    id: 't2-22', difficulty: 2,
    text: "Il y a trois boutons « Valider » dans l'application. Comment rédiger la demande pour modifier le bon ?",
    options: [
      "Écrire « le bouton Valider » et laisser l'IA choisir celui qui lui semble le plus logique",
      "Préciser l'écran et l'emplacement du bouton, idéalement avec une capture",
      "Demander à l'IA de modifier les trois boutons, par sécurité",
      "Renommer les trois boutons avant de formuler la demande"
    ],
    correctAnswer: 1,
    explanation: "Désigner sans ambiguïté l'élément visé (écran, position, texte voisin) évite que l'IA modifie le mauvais bouton ou les trois.",
  },
  {
    id: 't2-23', difficulty: 2,
    text: "Pourquoi demander à l'IA de reformuler votre demande avant d'agir ?",
    options: [
      "Pour obtenir une version plus courte du prompt à réutiliser",
      "Pour que l'IA apprenne votre style d'écriture",
      "Pour vérifier qu'elle a compris la même chose que vous",
      "Pour réduire la durée de la session de travail"
    ],
    correctAnswer: 2,
    explanation: "La reformulation révèle les malentendus avant qu'ils produisent du code. Si elle est fausse, vous corrigez la demande au lieu de corriger le résultat.",
  },
  {
    id: 't2-24', difficulty: 3,
    text: "L'IA propose un plan en cinq étapes, dont une qui modifie la base de données. Que faire avant de valider ?",
    options: [
      "Valider immédiatement, car un plan proposé par l'IA ne peut pas contenir d'erreur",
      "Demander à l'IA d'exécuter les étapes dans l'ordre inverse",
      "Refuser tout plan qui touche à la base de données",
      "Relire chaque étape et vérifier qu'elle correspond bien à votre besoin"
    ],
    correctAnswer: 3,
    explanation: "Un plan se valide en connaissance de cause : chaque étape doit être utile et maîtrisée, surtout celles qui touchent aux données.",
    glossary: 'Mode plan'
  },
  {
    id: 't2-25', difficulty: 1,
    text: "Qu'est-ce qu'une itération dans un projet de vibe coding ?",
    options: [
      "Un cycle : demander, tester, ajuster, pour améliorer le produit pas à pas",
      "Une copie de sauvegarde automatique créée par l'hébergeur chaque nuit",
      "Un type d'erreur propre aux applications générées par une IA",
      "Une étape finale de validation réalisée par le client"
    ],
    correctAnswer: 0,
    explanation: "Le vibe coding avance par cycles courts : une demande, un test, un ajustement. Chaque itération rapproche le produit du besoin initial.",
    glossary: 'Itération'
  },
  {
    id: 't2-26', difficulty: 2,
    text: "Pour obtenir un style visuel cohérent sur toute l'application, quelle méthode est la plus efficace ?",
    options: [
      "Décrire le style à nouveau, avec des mots différents, au moment de créer chaque écran",
      "Définir une fois la palette, les polices et les composants, puis s'y référer",
      "Laisser l'IA choisir un style différent pour chaque page",
      "Ajouter le style à la toute fin du projet, en une seule demande"
    ],
    correctAnswer: 1,
    explanation: "Des règles visuelles définies une fois (couleurs, typographies, boutons) et rappelées comme référence évitent un rendu différent d'un écran à l'autre.",
    glossary: 'Composant UI'
  },
  {
    id: 't2-27', difficulty: 2,
    text: "Quelle formulation de contrainte est la plus claire pour l'IA ?",
    options: [
      "« Essaie d'éviter, si possible, de trop changer les choses. »",
      "« Fais attention à ne rien casser, tu sais ce que je veux dire. »",
      "« Ne modifie que le fichier de la page Profil. »",
      "« Garde l'esprit du projet comme tu le sens. »"
    ],
    correctAnswer: 2,
    explanation: "Une contrainte efficace est précise et vérifiable. Les formules floues (« si possible », « comme tu le sens ») laissent l'IA interpréter.",
    glossary: 'Périmètre (scope)'
  },
  {
    id: 't2-28', difficulty: 3,
    text: "Vous corrigez un bug, mais l'IA propose aussi d'en profiter pour réorganiser tout le code. Que faire ?",
    options: [
      "Accepter, car une réorganisation complète corrige souvent d'autres bugs",
      "Accepter, puis tester uniquement la fonctionnalité concernée par le bug",
      "Demander la réorganisation et la correction dans le même commit",
      "Corriger d'abord le bug seul, tester, puis traiter la réorganisation à part"
    ],
    correctAnswer: 3,
    explanation: "Mélanger correction et réorganisation rend les problèmes difficiles à isoler. Un changement à la fois, testé et sauvegardé, garde le projet sous contrôle.",
    glossary: 'Refactorisation (refactoring)'
  },
  {
    id: 't2-29', difficulty: 2,
    text: "Que doit contenir le premier prompt d'un nouveau projet pour bien démarrer ?",
    options: [
      "L'objectif du produit, les utilisateurs cibles, les fonctionnalités clés et la stack",
      "Uniquement le nom de l'application et sa couleur principale",
      "La liste des bugs que l'on souhaite éviter dans les prochains mois de développement du projet",
      "Le code complet d'une application existante à recopier"
    ],
    correctAnswer: 0,
    explanation: "Le prompt de démarrage cadre tout le projet : pour qui, pour quoi, avec quelles fonctionnalités prioritaires et quels outils techniques.",
    glossary: 'Prompt zero'
  },
  {
    id: 't2-30', difficulty: 2,
    text: "Comment vérifier qu'une nouvelle version répond toujours aux besoins définis au cadrage ?",
    options: [
      "Compter le nombre de lignes de code ajoutées depuis la version précédente",
      "Rejouer les scénarios d'usage prévus et contrôler chaque étape du parcours",
      "Demander à l'IA si elle pense que la version est satisfaisante",
      "Comparer la taille des fichiers avec celle de la version précédente"
    ],
    correctAnswer: 1,
    explanation: "Les scénarios d'usage du cadrage servent de référence : les rejouer après chaque itération montre si le produit reste aligné sur le besoin.",
    glossary: 'Critère de validation'
  },
  {
    id: 't2-31', difficulty: 3,
    text: "Le texte généré pour une page d'accueil est trop technique pour le public visé. Quelle correction de prompt est la plus efficace ?",
    options: [
      "Demander un texte plus long pour que tout soit expliqué en détail",
      "Demander à l'IA de supprimer tous les mots de plus de trois syllabes",
      "Décrire le public cible et le ton attendu, avec une phrase d'exemple",
      "Remplacer le texte par une image pour éviter le problème"
    ],
    correctAnswer: 2,
    explanation: "Préciser à qui l'on parle et le ton souhaité, avec un exemple, permet à l'IA d'ajuster le niveau de langage au public.",
  },
  {
    id: 't2-32', difficulty: 2,
    text: "Pourquoi garder une trace des prompts qui ont bien fonctionné ?",
    options: [
      "Parce que l'IA refuse de traiter deux fois le même prompt",
      "Parce que tous les prompts utilisés sont exigés par l'hébergeur lors de la mise en ligne",
      "Pour pouvoir les vendre aux autres utilisateurs de l'IA",
      "Pour les réutiliser et gagner en régularité sur les prochaines demandes"
    ],
    correctAnswer: 3,
    explanation: "Une bibliothèque de prompts éprouvés fait gagner du temps et donne des résultats plus constants sur les tâches récurrentes.",
    glossary: 'Prompting'
  },
  {
    id: 't2-33', difficulty: 2,
    text: "Votre application de notes prévoit quatre briques : la connexion des utilisateurs, l'espace personnel où chacun retrouve ses notes, une page de présentation publique et un thème sombre. Quelles deux briques vaut-il mieux ne pas développer en même temps ?",
    options: [
      "La connexion et l'espace personnel des notes",
      "La page de présentation et le thème sombre",
      "La page de présentation et la connexion",
      "Le thème sombre et l'espace personnel des notes"
    ],
    correctAnswer: 0,
    explanation: "L'espace personnel dépend de la connexion : il affiche les notes de l'utilisateur connecté. Développées ensemble, un bug ne pourrait pas être attribué à l'une ou à l'autre. On construit et on teste la connexion, puis l'espace personnel ; les deux autres briques sont indépendantes.",
    glossary: 'Itération'
  }
];
