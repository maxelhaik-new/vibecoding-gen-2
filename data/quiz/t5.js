// T5 — Bonnes pratiques (usages responsables, veille)
export default [
  {
    id: 't5-01', difficulty: 2,
    text: "Comment choisir le modèle d'IA le plus adapté à une tâche ?",
    options: [
      "Prendre toujours le modèle le plus récent, quel que soit le besoin ou le budget du projet",
      "Choisir le modèle dont le nom est le plus connu du grand public",
      "Comparer capacités, rapidité, taille de contexte et coût au regard du besoin",
      "Utiliser le même modèle pour toutes les tâches, par habitude"
    ],
    correctAnswer: 2,
    explanation: "Le bon modèle résulte d'un compromis : une tâche simple n'a pas besoin du modèle le plus puissant, une tâche complexe peut justifier un modèle plus coûteux.",
  },
  {
    id: 't5-02', difficulty: 2,
    text: "Votre application doit classer des milliers de messages courts par catégorie. Quel type de modèle privilégier ?",
    options: [
      "Un modèle léger et rapide, suffisant pour une tâche simple et répétitive",
      "Le modèle le plus puissant disponible, appelé séparément pour chaque message à classer",
      "Un modèle de génération d'images, plus précis pour classer",
      "Aucun modèle : la tâche est impossible pour une IA"
    ],
    correctAnswer: 0,
    explanation: "Pour des tâches simples en grand volume, un modèle léger coûte moins cher, répond plus vite et consomme moins d'énergie, avec une qualité suffisante.",
  },
  {
    id: 't5-03', difficulty: 2,
    text: "Comment est généralement facturé l'usage d'une API de modèle de langage ?",
    options: [
      "Au nombre de pages de l'application qui utilisent l'IA",
      "Au nombre de tokens envoyés et générés",
      "Au nombre d'utilisateurs inscrits sur votre site",
      "Par un forfait unique, quel que soit le volume"
    ],
    correctAnswer: 1,
    explanation: "La plupart des API facturent les tokens en entrée (votre texte) et en sortie (la réponse). Des prompts longs ou des réponses verbeuses augmentent le coût.",
    glossary: 'Token'
  },
  {
    id: 't5-04', difficulty: 3,
    text: "L'éditeur annonce l'arrêt d'un modèle utilisé par votre application dans six mois. Comment s'y préparer ?",
    options: [
      "Ignorer l'annonce, l'application continuera à fonctionner après l'arrêt",
      "Supprimer la fonctionnalité qui utilise l'IA dès aujourd'hui",
      "Copier le modèle sur votre ordinateur pour l'utiliser après son arrêt",
      "Tester un modèle de remplacement et planifier la migration avant la date"
    ],
    correctAnswer: 3,
    explanation: "Les modèles sont régulièrement dépréciés. Un modèle de remplacement testé à l'avance évite une panne le jour de l'arrêt.",
    glossary: 'Dépréciation'
  },
  {
    id: 't5-05', difficulty: 2,
    text: "Selon l'AI Act européen, que faut-il faire quand un utilisateur échange avec un chatbot dans votre application ?",
    options: [
      "L'informer clairement qu'il interagit avec une IA",
      "Lui faire croire qu'il échange avec un conseiller humain",
      "Lui demander une pièce d'identité avant chaque échange",
      "Masquer le nom du modèle utilisé pour éviter la concurrence"
    ],
    correctAnswer: 0,
    explanation: "L'AI Act impose une obligation de transparence : une personne doit savoir qu'elle interagit avec un système d'IA, sauf si c'est évident.",
    glossary: 'AI Act'
  },
  {
    id: 't5-06', difficulty: 2,
    text: "Comment l'AI Act européen encadre-t-il les systèmes d'IA ?",
    options: [
      "Il interdit tout usage de l'IA dans les applications grand public",
      "Il applique les mêmes règles à tous les usages, sans distinction",
      "Il fixe des obligations proportionnées au niveau de risque de l'usage",
      "Il ne concerne que les entreprises qui fabriquent des ordinateurs"
    ],
    correctAnswer: 2,
    explanation: "L'AI Act suit une approche par les risques : certains usages sont interdits, d'autres très encadrés, d'autres soumis surtout à des obligations de transparence.",
    glossary: 'AI Act'
  },
  {
    id: 't5-07', difficulty: 2,
    text: "Un outil de tri de CV généré par IA écarte plus souvent certains profils. De quel problème s'agit-il ?",
    options: [
      "D'une panne de serveur",
      "D'un biais reproduit par le système",
      "D'une erreur de mise en page",
      "D'un problème de connexion internet"
    ],
    correctAnswer: 1,
    explanation: "Une IA peut reproduire ou amplifier les biais présents dans ses données ou ses consignes. Il faut tester le système sur des profils variés et garder un contrôle humain.",
    glossary: 'Biais algorithmique'
  },
  {
    id: 't5-08', difficulty: 2,
    text: "Quelle pratique réduit l'impact environnemental de l'usage de l'IA dans un projet ?",
    options: [
      "Relancer chaque demande plusieurs fois pour comparer les résultats",
      "Utiliser systématiquement le plus gros modèle disponible",
      "Générer des images haute définition pour chaque bouton et chaque icône de l'interface",
      "Choisir un modèle proportionné à la tâche et éviter les requêtes inutiles"
    ],
    correctAnswer: 3,
    explanation: "Chaque requête consomme de l'énergie, d'autant plus avec un gros modèle. Un modèle adapté et des demandes ciblées limitent cet impact.",
  },
  {
    id: 't5-09', difficulty: 1,
    text: "Laquelle de ces pratiques améliore l'accessibilité d'une application ?",
    options: [
      "Ajouter un texte alternatif aux images porteuses d'information",
      "Utiliser du texte gris clair sur fond blanc pour un rendu épuré",
      "Transmettre les informations uniquement par la couleur",
      "Désactiver la navigation au clavier pour simplifier l'interface"
    ],
    correctAnswer: 0,
    explanation: "Le texte alternatif permet aux lecteurs d'écran de décrire les images. Contraste suffisant, navigation au clavier et informations non limitées à la couleur sont d'autres bases.",
    glossary: 'Accessibilité'
  },
  {
    id: 't5-10', difficulty: 2,
    text: "Pourquoi vérifier la licence d'une librairie open source avant de l'utiliser ?",
    options: [
      "Parce que les librairies open source sont toutes payantes",
      "Parce que la licence fixe la vitesse d'exécution de la librairie",
      "Parce que la licence précise les conditions d'utilisation et de redistribution",
      "Parce que la licence indique le nombre d'utilisateurs autorisés sur votre site"
    ],
    correctAnswer: 2,
    explanation: "Une licence open source autorise l'usage sous conditions (mention de l'auteur, partage des modifications…). Il faut s'assurer qu'elle est compatible avec votre projet.",
  },
  {
    id: 't5-11', difficulty: 2,
    text: "Avant de confier du code ou des documents professionnels à un outil d'IA, que faut-il vérifier ?",
    options: [
      "La couleur de l'interface de l'outil",
      "Ses conditions d'utilisation des données, notamment pour l'entraînement",
      "Le nombre de langues proposées par l'outil",
      "La date de création de l'entreprise éditrice et le nombre de ses salariés"
    ],
    correctAnswer: 1,
    explanation: "Selon l'offre et les réglages, les contenus envoyés peuvent être conservés ou servir à l'entraînement. Il faut le vérifier et respecter la politique de son organisation.",
  },
  {
    id: 't5-12', difficulty: 1,
    text: "Qui est responsable du code mis en ligne lorsqu'il a été généré par une IA ?",
    options: [
      "L'éditeur du modèle d'IA, dans tous les cas",
      "Personne, puisque le code a été généré automatiquement",
      "L'hébergeur qui publie l'application",
      "La personne ou l'organisation qui publie l'application"
    ],
    correctAnswer: 3,
    explanation: "L'IA est un outil. Celui qui décide de publier l'application reste responsable de son fonctionnement, de sa sécurité et du respect des règles.",
  },
  {
    id: 't5-13', difficulty: 2,
    text: "Quelle source privilégier pour suivre les évolutions d'un outil d'IA que vous utilisez ?",
    options: [
      "La documentation officielle et le journal des versions de l'éditeur",
      "Les publicités qui apparaissent sur les réseaux sociaux",
      "Les rumeurs relayées sans source dans les forums",
      "Les réponses de l'IA elle-même lorsqu'on l'interroge sur ses propres nouveautés"
    ],
    correctAnswer: 0,
    explanation: "La documentation et le changelog officiels sont les sources les plus fiables. L'IA, elle, ne connaît pas les évolutions postérieures à son entraînement.",
    glossary: 'Veille technologique'
  },
  {
    id: 't5-14', difficulty: 2,
    text: "Un nouvel outil de vibe coding fait le buzz. Quelle démarche adopter avant de l'utiliser sur un projet client ?",
    options: [
      "L'adopter immédiatement pour ne pas prendre de retard",
      "Attendre qu'il soit utilisé par toutes les entreprises du secteur",
      "Le tester sur un petit projet et le comparer à vos outils actuels",
      "Migrer tous vos projets existants vers ce nouvel outil"
    ],
    correctAnswer: 2,
    explanation: "Un test sur un projet sans enjeu permet d'évaluer l'outil (fonctionnalités, coûts, limites) avant de l'adopter là où une erreur coûterait cher.",
    glossary: 'Veille technologique'
  },
  {
    id: 't5-15', difficulty: 2,
    text: "Quels critères permettent de comparer deux outils de génération de code ?",
    options: [
      "Le nombre d'abonnés de leurs comptes officiels sur les principaux réseaux sociaux",
      "Les fonctionnalités, les coûts, la performance et les limites constatées",
      "La couleur de leur logo et la qualité de leur site vitrine",
      "Le pays d'origine de leurs fondateurs uniquement"
    ],
    correctAnswer: 1,
    explanation: "Un choix d'outil se justifie par une comparaison technique : ce qu'il sait faire, ce qu'il coûte, sa fiabilité et ses contraintes.",
    glossary: 'Benchmark'
  },
  {
    id: 't5-16', difficulty: 3,
    text: "Pourquoi garder le code de votre application dans un dépôt Git plutôt que seulement dans une plateforme d'IA en ligne ?",
    options: [
      "Parce que les plateformes d'IA suppriment le code au bout d'une semaine",
      "Parce que Git génère automatiquement du code de meilleure qualité",
      "Parce que les plateformes d'IA interdisent la mise en ligne",
      "Pour ne pas dépendre d'un seul outil et pouvoir changer de plateforme"
    ],
    correctAnswer: 3,
    explanation: "Un code versionné dans un dépôt vous appartient et reste exploitable avec d'autres outils. Cela limite la dépendance à un fournisseur.",
    glossary: 'Dépôt Git (repository)'
  },
  {
    id: 't5-17', difficulty: 2,
    text: "Comment interpréter un classement (benchmark) qui place un modèle en tête ?",
    options: [
      "Comme une indication utile, à confirmer par des tests sur vos propres tâches",
      "Comme la preuve que ce modèle est le meilleur pour tous les usages",
      "Comme une information sans intérêt, car les classements publiés sont toujours faux",
      "Comme une obligation d'utiliser ce modèle dans vos projets"
    ],
    correctAnswer: 0,
    explanation: "Un benchmark mesure des performances sur des tests précis. Vos besoins réels peuvent différer : seul un essai sur vos tâches confirme le bon choix.",
    glossary: 'Benchmark'
  },
  {
    id: 't5-18', difficulty: 2,
    text: "Qu'appelle-t-on le biais d'automatisation ?",
    options: [
      "La tendance d'une IA à répondre toujours dans la même langue",
      "Le ralentissement d'une application qui utilise trop d'automatismes en arrière-plan",
      "La tendance à faire trop confiance à un résultat produit par une machine",
      "L'erreur d'un serveur qui exécute deux fois la même tâche"
    ],
    correctAnswer: 2,
    explanation: "On a tendance à accepter sans vérifier ce que produit un outil automatique. Garder un regard critique et tester les résultats protège de ce biais.",
  },
  {
    id: 't5-19', difficulty: 2,
    text: "L'IA vous fournit une statistique précise pour la page d'accueil de votre application. Que faire avant de la publier ?",
    options: [
      "La publier telle quelle, l'IA cite toujours des chiffres exacts",
      "Vérifier le chiffre auprès d'une source fiable et la citer",
      "Arrondir le chiffre pour qu'il paraisse plus crédible",
      "Demander à l'IA de reformuler la phrase sans vérifier le chiffre"
    ],
    correctAnswer: 1,
    explanation: "Une IA peut inventer des chiffres plausibles. Toute information factuelle publiée doit être vérifiée et, idéalement, sourcée.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't5-20', difficulty: 2,
    text: "Votre application génère des textes ou des images avec une IA. Quelle pratique est responsable vis-à-vis des utilisateurs ?",
    options: [
      "Présenter les contenus comme entièrement rédigés par des humains",
      "Supprimer toute mention de l'IA dans les conditions d'utilisation",
      "Masquer l'origine des contenus pour éviter les questions",
      "Indiquer clairement que ces contenus sont générés par une IA"
    ],
    correctAnswer: 3,
    explanation: "Signaler les contenus générés est une exigence de transparence, renforcée par l'AI Act pour certains contenus. Cela permet à l'utilisateur d'exercer son esprit critique.",
    glossary: 'AI Act'
  },
  {
    id: 't5-21', difficulty: 3,
    text: "Pour traiter des données très confidentielles avec une IA, quelle option limite le plus les transferts vers l'extérieur ?",
    options: [
      "Un modèle exécuté sur une infrastructure que vous maîtrisez",
      "Un chatbot gratuit grand public, sans compte",
      "Un modèle accessible par une extension de navigateur inconnue",
      "Un service d'IA choisi pour la seule raison qu'il est le moins cher"
    ],
    correctAnswer: 0,
    explanation: "Un modèle hébergé en interne (ou chez un prestataire encadré contractuellement) évite d'envoyer les données à des services sur lesquels vous n'avez pas de garantie.",
  },
  {
    id: 't5-22', difficulty: 2,
    text: "Vous générez une illustration avec une IA pour votre site commercial. Que faut-il vérifier ?",
    options: [
      "Que l'image fait plus de 10 mégaoctets",
      "Que l'image a été générée un jour ouvré",
      "Les droits d'usage commercial accordés par l'outil et l'absence de copie d'une œuvre",
      "Que l'image contient bien le logo de l'outil utilisé, exigé pour tout usage commercial"
    ],
    correctAnswer: 2,
    explanation: "Les droits d'usage dépendent de l'outil et de son offre. Une image trop proche d'une œuvre ou d'une marque existante peut aussi poser un problème juridique.",
  },
  {
    id: 't5-23', difficulty: 2,
    text: "Pourquoi revoir régulièrement les outils et modèles utilisés dans votre démarche de vibe coding ?",
    options: [
      "Parce que la réglementation impose de changer d'outil d'IA au moins une fois par an",
      "Parce que les anciens outils effacent les projets créés",
      "Parce que les projets ne fonctionnent plus après six mois",
      "Parce que les outils évoluent vite : coûts, capacités et limites changent"
    ],
    correctAnswer: 3,
    explanation: "Le domaine évolue très rapidement. Une veille régulière permet d'adapter sa démarche aux nouvelles capacités, aux nouveaux prix et aux nouvelles règles.",
    glossary: 'Veille technologique'
  },
  {
    id: 't5-24', difficulty: 2,
    text: "Quelle limite d'un outil d'IA est-il important de documenter dans un projet ?",
    options: [
      "Sa taille de contexte, son risque d'hallucination ou sa date d'arrêt annoncée",
      "Le nom de la personne qui a installé l'outil et la date exacte de son installation",
      "La couleur du thème choisi dans l'outil",
      "Le nombre de fois où l'outil a été ouvert"
    ],
    correctAnswer: 0,
    explanation: "Connaître et noter les limites des outils (contexte, hallucinations, dépréciation, coûts) permet d'anticiper les risques et de justifier ses choix.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't5-25', difficulty: 2,
    text: "Un utilisateur malvoyant navigue avec un lecteur d'écran. Quel élément de votre interface risque de le bloquer ?",
    options: [
      "Un titre de page clair et unique, placé en haut de chaque écran",
      "Un bouton représenté uniquement par une icône, sans libellé",
      "Un formulaire dont chaque champ a une étiquette",
      "Un texte bien contrasté sur un fond uni"
    ],
    correctAnswer: 1,
    explanation: "Sans libellé (texte visible ou attribut accessible), un lecteur d'écran ne peut pas annoncer la fonction d'un bouton-icône.",
    glossary: 'Accessibilité'
  },
  {
    id: 't5-26', difficulty: 3,
    text: "Une fonctionnalité d'IA de votre application donne parfois des réponses erronées. Quelle mesure responsable mettre en place ?",
    options: [
      "Désactiver les messages d'erreur pour ne pas inquiéter les utilisateurs",
      "Présenter les réponses comme infaillibles pour rassurer les utilisateurs et renforcer leur confiance",
      "Signaler aux utilisateurs que les réponses peuvent être inexactes et prévoir une vérification",
      "Augmenter la longueur des réponses pour qu'elles paraissent plus fiables"
    ],
    correctAnswer: 2,
    explanation: "Être transparent sur les limites et prévoir un contrôle (humain ou automatique) protège les utilisateurs et votre responsabilité.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't5-27', difficulty: 2,
    text: "Pourquoi éviter de faire générer des contenus inutiles par l'IA, comme des pages jamais consultées ?",
    options: [
      "Parce que l'IA refuse de générer plus de dix pages par projet",
      "Parce que les pages inutiles améliorent le référencement",
      "Parce que les contenus générés sont automatiquement publics",
      "Parce que chaque génération a un coût financier et énergétique"
    ],
    correctAnswer: 3,
    explanation: "Chaque appel au modèle consomme des ressources. Générer uniquement ce qui sert au produit réduit les coûts et l'empreinte environnementale.",
  },
  {
    id: 't5-28', difficulty: 2,
    text: "Comment justifier le choix d'un outil d'IA dans le dossier de votre projet ?",
    options: [
      "Par une comparaison argumentée avec d'autres options sur des critères précis",
      "En indiquant simplement que l'outil est à la mode",
      "En citant uniquement le prix de l'abonnement mensuel",
      "En reprenant tel quel le texte publicitaire publié sur le site de l'éditeur de l'outil"
    ],
    correctAnswer: 0,
    explanation: "Un choix d'outil se justifie par des critères (fonctionnalités, coût, performance, limites) et une comparaison avec les alternatives.",
  },
  {
    id: 't5-29', difficulty: 2,
    text: "Pourquoi garder un contrôle humain sur une décision importante proposée par une IA (refus d'un dossier, par exemple) ?",
    options: [
      "Parce que l'IA est plus lente qu'un humain pour décider",
      "Parce qu'une erreur ou un biais de l'IA peut nuire gravement à une personne",
      "Parce que l'IA ne sait pas produire de décision écrite",
      "Parce que l'hébergeur l'exige pour toute application qui utilise un modèle d'IA"
    ],
    correctAnswer: 1,
    explanation: "Quand une décision affecte une personne, une vérification humaine permet de corriger une erreur ou un biais du système avant qu'il ne cause un tort.",
    glossary: 'Biais algorithmique'
  },
  {
    id: 't5-30', difficulty: 2,
    text: "L'IA reprend dans votre projet un long extrait de code trouvé dans un dépôt public. Quel risque faut-il garder en tête ?",
    options: [
      "Le code risque de ralentir fortement l'ordinateur pendant sa génération par l'IA",
      "Le code ne pourra pas être enregistré avec Git",
      "Ce code peut être soumis à une licence qui impose des conditions d'usage",
      "Le code sera automatiquement supprimé à la prochaine mise à jour"
    ],
    correctAnswer: 2,
    explanation: "Un code repris d'un projet existant reste soumis à sa licence. En cas de doute, il faut identifier la source et vérifier les conditions d'usage.",
  },
  {
    id: 't5-31', difficulty: 1,
    text: "Quelle attitude adopter face à une réponse d'IA qui semble très sûre d'elle ?",
    options: [
      "L'accepter, car l'assurance du ton garantit l'exactitude",
      "La rejeter systématiquement, car l'IA se trompe toujours",
      "La reformuler soi-même pour la rendre plus convaincante",
      "La vérifier, car un ton assuré ne garantit pas l'exactitude"
    ],
    correctAnswer: 3,
    explanation: "Une IA formule ses réponses avec la même assurance qu'elles soient justes ou fausses. Seule la vérification permet de trancher.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't5-32', difficulty: 3,
    text: "Comment suivre efficacement l'actualité des outils d'IA sans y passer tout son temps ?",
    options: [
      "Sélectionner quelques sources fiables et prévoir un temps régulier de veille",
      "Tester chaque nouvel outil le jour de sa sortie",
      "Lire l'intégralité des publications sur tous les réseaux sociaux, chaque jour",
      "Attendre que les clients signalent les nouveaux outils"
    ],
    correctAnswer: 0,
    explanation: "Une veille efficace repose sur des sources choisies (documentation, blogs officiels, newsletters spécialisées) et un rendez-vous régulier, plutôt que sur un flux continu.",
    glossary: 'Veille technologique'
  }
];
