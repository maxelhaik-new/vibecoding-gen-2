// T1 — IA et outils de Vibe Coding
// Identifiants retirés, à ne jamais réutiliser : t1-18 (2026-12-09).
export default [
  {
    id: 't1-01', difficulty: 1,
    text: "Pour un modèle de langage, qu'est-ce qu'un token ?",
    options: [
      "Un fragment de texte, souvent un morceau de mot, que le modèle lit et produit",
      "Un mot de passe temporaire qui autorise l'accès au modèle pendant une session",
      "Une unité de calcul qui mesure la puissance du serveur hébergeant le modèle",
      "Une ligne de code complète, comptée comme une seule unité par le modèle"
    ],
    correctAnswer: 0,
    explanation: "Le modèle découpe le texte en tokens (morceaux de mots, ponctuation, espaces). La taille du contexte, la longueur des réponses et le coût d'usage se mesurent en tokens.",
    glossary: 'Token'
  },
  {
    id: 't1-02', difficulty: 2,
    text: "Vous envoyez deux fois exactement le même prompt et obtenez deux codes différents. Pourquoi ?",
    options: [
      "Le modèle a appris de votre premier message et corrige sa première version",
      "La génération comporte une part de hasard : plusieurs réponses sont possibles",
      "Le second envoi a été traité par un modèle moins performant que le premier",
      "Le modèle consulte internet à chaque envoi et trouve d'autres exemples de code"
    ],
    correctAnswer: 1,
    explanation: "Un modèle génératif choisit sa réponse parmi plusieurs suites probables. Deux demandes identiques peuvent donc produire des résultats différents : il faut toujours tester ce qui est généré.",
    glossary: 'IA générative (LLM)'
  },
  {
    id: 't1-03', difficulty: 2,
    text: "Vous ouvrez une nouvelle session avec un agent de code. Que sait-il de la conversation de la veille ?",
    options: [
      "Tout : il conserve l'historique complet de chaque projet sur lequel il a travaillé",
      "Uniquement les messages où vous lui avez demandé explicitement de se souvenir",
      "Rien, sauf ce qui est écrit dans les fichiers du projet qu'il peut relire",
      "Seulement le dernier message envoyé, conservé automatiquement d'une session à l'autre"
    ],
    correctAnswer: 2,
    explanation: "Chaque session repart d'un contexte vide. L'agent retrouve la mémoire du projet en relisant ses fichiers : le code, la documentation et les fichiers de consignes.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't1-04', difficulty: 2,
    text: "Après une très longue conversation, l'IA oublie une règle donnée au début. Quelle est la cause la plus probable ?",
    options: [
      "La règle a été effacée parce qu'elle contredisait une demande plus récente",
      "Le modèle a été mis à jour pendant la conversation et a perdu ses réglages",
      "L'IA applique uniquement les règles répétées dans chacun des messages envoyés",
      "Le contexte est saturé et les premiers échanges sont moins bien suivis"
    ],
    correctAnswer: 3,
    explanation: "Le contexte d'un modèle est limité. Quand il se remplit, les anciens échanges sont compressés ou moins bien suivis. Les règles durables doivent vivre dans un fichier de consignes, pas seulement dans la conversation.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't1-05', difficulty: 1,
    text: "Lequel de ces outils est un agent capable de modifier les fichiers d'un projet sur votre ordinateur ?",
    options: [
      "Un outil comme Claude Code, Codex ou Antigravity, ouvert sur le projet",
      "Un moteur de recherche qui affiche des extraits de documentation",
      "Un traitement de texte doté d'un correcteur orthographique automatique",
      "Une application de prise de notes synchronisée avec le cloud"
    ],
    correctAnswer: 0,
    explanation: "Un agent de code travaille dans le dossier du projet : il lit les fichiers, les modifie et peut lancer des commandes, avec votre autorisation.",
    glossary: 'Terminal / CLI'
  },
  {
    id: 't1-06', difficulty: 2,
    text: "Pourquoi un agent de code demande-t-il votre accord avant d'exécuter certaines commandes ?",
    options: [
      "Parce que chaque commande exécutée est facturée séparément sur votre compte d'abonnement",
      "Pour que vous gardiez le contrôle sur les actions qui modifient votre environnement",
      "Parce qu'il ne peut pas lire le résultat d'une commande sans votre aide",
      "Pour vérifier que vous êtes bien connecté à internet avant de continuer"
    ],
    correctAnswer: 1,
    explanation: "Une commande peut installer, supprimer ou envoyer des éléments. Les demandes de permission vous laissent décider de ce que l'agent a le droit de faire.",
    glossary: 'Bac à sable (sandboxing)'
  },
  {
    id: 't1-07', difficulty: 2,
    text: "Une librairie est sortie il y a deux mois et l'IA ne la connaît pas. Quelle est la meilleure réaction ?",
    options: [
      "Changer de librairie, car l'IA ne saura jamais l'utiliser correctement",
      "Insister avec le même prompt jusqu'à ce que l'IA trouve la bonne syntaxe",
      "Fournir à l'IA la documentation à jour de la librairie dans votre demande",
      "Attendre la prochaine version du modèle avant de commencer le développement"
    ],
    correctAnswer: 2,
    explanation: "Les connaissances d'un modèle s'arrêtent à une date de coupure. Lui fournir la documentation récente lui donne les informations qui lui manquent et limite les inventions.",
    glossary: 'RAG (Retrieval-Augmented Generation)'
  },
  {
    id: 't1-08', difficulty: 2,
    text: "L'IA utilise une fonction qui n'existe dans aucune version de la librairie. Comment limiter ce risque ?",
    options: [
      "Augmenter la longueur du prompt pour que l'IA dispose de plus de mots",
      "Demander à l'IA d'écrire le code plus vite pour éviter qu'elle se disperse",
      "Utiliser uniquement des librairies anciennes, que tous les modèles connaissent",
      "Lui donner la documentation officielle et tester chaque fonction générée"
    ],
    correctAnswer: 3,
    explanation: "Inventer une fonction plausible mais inexistante est une hallucination typique. La documentation officielle dans le contexte et le test systématique du code limitent ce risque.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't1-09', difficulty: 2,
    text: "Pourquoi confier une recherche dans tout le code à un sous-agent plutôt qu'à la session principale ?",
    options: [
      "Pour que la recherche n'encombre pas le contexte de la session principale",
      "Parce qu'un sous-agent a le droit de modifier des fichiers interdits à l'agent",
      "Parce que seul un sous-agent peut lire les fichiers de plus de cent lignes",
      "Pour que la recherche soit facturée sur un autre compte que le vôtre"
    ],
    correctAnswer: 0,
    explanation: "Un sous-agent travaille avec son propre contexte et ne renvoie que sa conclusion. La session principale garde ainsi de la place pour la suite du travail.",
    glossary: 'Sous-agent (subagent)'
  },
  {
    id: 't1-10', difficulty: 2,
    text: "Vous voulez que votre agent de code (Claude Code, Codex, Antigravity…) consulte directement les tables de votre base Supabase. Que mettez-vous en place ?",
    options: [
      "Un export manuel des tables en fichier texte, recopié dans chaque message",
      "Un serveur MCP qui relie l'agent de code à votre projet Supabase",
      "Une nouvelle colonne dans chaque table, réservée aux échanges avec l'IA",
      "Un second compte Supabase créé spécialement pour l'agent de code"
    ],
    correctAnswer: 1,
    explanation: "Un serveur MCP donne à l'agent un accès outillé à un service externe : il peut alors lire la structure et les données de la base sans copier-coller.",
    glossary: 'MCP (Model Context Protocol)'
  },
  {
    id: 't1-11', difficulty: 1,
    text: "Que produit une IA générative à partir d'une instruction écrite en langage courant ?",
    options: [
      "Uniquement une liste de liens vers des sites qui traitent du sujet demandé",
      "Uniquement une note qui évalue la qualité de l'instruction reçue",
      "Un nouveau contenu : texte, code ou image, selon le modèle utilisé",
      "Une copie exacte d'un document existant correspondant à la demande"
    ],
    correctAnswer: 2,
    explanation: "Une IA générative crée un contenu nouveau à partir d'une instruction. C'est ce qui permet de générer du code d'application à partir d'une description en français.",
    glossary: 'IA générative (LLM)'
  },
  {
    id: 't1-12', difficulty: 1,
    text: "Qu'est-ce que le vibe coding ?",
    options: [
      "Une méthode qui consiste à écrire tout le code à la main, sans aucun outil",
      "Un langage de programmation conçu pour les applications musicales",
      "Une technique de test qui vérifie le code ligne par ligne avant chaque mise en ligne",
      "Une pratique qui consiste à créer une application en guidant une IA en langage naturel"
    ],
    correctAnswer: 3,
    explanation: "Le vibe coding consiste à concevoir, générer et déployer une application en pilotant des outils d'IA générative, sans compétences de développement avancées.",
    glossary: 'Vibe coding'
  },
  {
    id: 't1-13', difficulty: 2,
    text: "Votre agent de code annonce : « Le bug est corrigé. » Quelle est la bonne réaction ?",
    options: [
      "Vérifier vous-même dans l'application que le problème a disparu",
      "Considérer le bug comme résolu et passer à la fonctionnalité suivante",
      "Demander à l'agent de confirmer une seconde fois que le bug est corrigé",
      "Mettre l'application en ligne pour que les utilisateurs testent la correction"
    ],
    correctAnswer: 0,
    explanation: "L'agent peut se tromper sur le résultat de son propre travail. Seul un test réel dans l'application confirme qu'une correction fonctionne.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't1-14', difficulty: 2,
    text: "Quelle différence principale entre un outil web (Bolt.new, Lovable, Google AI Studio…) et un agent de code local (Claude Code, Codex, Antigravity…) ?",
    options: [
      "L'outil web écrit du code, alors que l'agent local ne fait que le relire",
      "L'outil web génère l'application en ligne, l'agent local travaille sur vos fichiers",
      "L'outil web ne peut pas créer d'interface graphique, contrairement à l'agent local installé",
      "L'outil web fonctionne sans IA, avec des modèles d'applications déjà prêts"
    ],
    correctAnswer: 1,
    explanation: "Les plateformes web génèrent et hébergent le projet en ligne. Un agent local agit sur le code présent sur votre ordinateur, ce qui donne plus de contrôle sur le projet.",
    glossary: 'Lovable'
  },
  {
    id: 't1-15', difficulty: 2,
    text: "Lequel de ces éléments est un outil qu'un agent de code utilise pour agir ?",
    options: [
      "La palette de couleurs choisie pour l'interface de l'application",
      "Le nombre de visiteurs mensuels de l'application en production",
      "La lecture d'un fichier du projet ou l'exécution d'une commande",
      "Le nom de domaine acheté pour publier l'application en ligne"
    ],
    correctAnswer: 2,
    explanation: "Un agent dispose d'outils : lire et écrire des fichiers, exécuter des commandes, chercher dans le code ou sur le web. C'est ce qui lui permet d'agir au-delà de la conversation.",
    glossary: 'Agent de code'
  },
  {
    id: 't1-16', difficulty: 3,
    text: "Pourquoi un contexte rempli d'informations inutiles peut-il dégrader les réponses de l'IA ?",
    options: [
      "Parce que l'IA refuse de répondre dès que le contexte dépasse la moitié de sa taille",
      "Parce que les informations inutiles sont automatiquement envoyées aux autres utilisateurs",
      "Parce que l'IA traite uniquement le premier message et ignore tout le reste",
      "Parce que l'IA doit répartir son attention et peut passer à côté de l'essentiel"
    ],
    correctAnswer: 3,
    explanation: "Plus le contexte contient d'éléments sans rapport, plus le modèle risque de se disperser. Un contexte ciblé (fichiers utiles, consignes claires) donne de meilleurs résultats.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't1-17', difficulty: 2,
    text: "Dans quel cas est-il utile de créer un skill pour votre agent de code ?",
    options: [
      "Pour une procédure que vous répétez souvent et voulez voir suivie de la même façon",
      "Pour une question ponctuelle à laquelle l'agent répond en une seule phrase",
      "Pour stocker les mots de passe des services utilisés par le projet",
      "Pour accélérer le chargement de l'application chez les utilisateurs finaux sur mobile"
    ],
    correctAnswer: 0,
    explanation: "Un skill regroupe des instructions réutilisables pour une tâche récurrente (par exemple une procédure de mise en ligne). L'agent le charge quand la tâche le demande.",
    glossary: 'SKILL (compétence agent)'
  },
  {
    id: 't1-19', difficulty: 1,
    text: "Un modèle multimodal est un modèle capable de…",
    options: [
      "fonctionner sur plusieurs ordinateurs à la fois sans connexion internet",
      "répondre dans plusieurs langues, mais uniquement sous forme de texte",
      "traiter plusieurs types de contenus, par exemple du texte et des images",
      "exécuter plusieurs applications en même temps sur un même serveur"
    ],
    correctAnswer: 2,
    explanation: "Un modèle multimodal comprend plusieurs formats d'entrée. C'est ce qui lui permet, par exemple, d'analyser une capture d'écran de votre application.",
    glossary: 'IA générative (LLM)'
  },
  {
    id: 't1-20', difficulty: 2,
    text: "Comment un agent de code repère-t-il une erreur au démarrage de l'application en local ?",
    options: [
      "Il reçoit un e-mail automatique de l'hébergeur à chaque erreur détectée",
      "Il devine l'erreur à partir du nom des fichiers modifiés récemment",
      "Il attend qu'un utilisateur signale l'erreur depuis l'application en ligne via le support",
      "Il lance la commande de démarrage et lit les messages affichés dans le terminal"
    ],
    correctAnswer: 3,
    explanation: "L'agent peut exécuter une commande, lire sa sortie (dont les messages d'erreur) et corriger le code en conséquence. C'est une boucle action, observation, correction.",
    glossary: "Logs d'erreur"
  },
  {
    id: 't1-21', difficulty: 2,
    text: "Avant de valider les modifications proposées par l'agent, que faut-il regarder en priorité ?",
    options: [
      "La liste des fichiers modifiés et la nature des changements",
      "Le nombre de tokens utilisés pour produire la réponse",
      "L'heure à laquelle la modification a été générée",
      "La longueur totale du message écrit par l'agent"
    ],
    correctAnswer: 0,
    explanation: "Relire les fichiers touchés et les changements permet de repérer une modification hors sujet ou trop large avant qu'elle ne casse autre chose.",
    glossary: 'Agent de code'
  },
  {
    id: 't1-22', difficulty: 1,
    text: "Qu'est-ce qu'un IDE agentique, comme Cursor ou Antigravity ?",
    options: [
      "Un hébergeur qui met en ligne les applications sans configuration",
      "Un éditeur de code qui intègre un agent IA capable de modifier le projet",
      "Une base de données qui stocke les conversations avec l'IA",
      "Un navigateur web spécialisé dans l'affichage et le test des applications mobiles"
    ],
    correctAnswer: 1,
    explanation: "Un IDE agentique est un éditeur de code dans lequel un agent IA peut lire, écrire et exécuter du code directement dans votre projet.",
    glossary: 'IDE agentique'
  },
  {
    id: 't1-23', difficulty: 2,
    text: "Pourquoi la fenêtre de contexte limite-t-elle la taille des projets qu'on peut confier en une seule fois à l'IA ?",
    options: [
      "Parce que l'IA refuse les projets qui comportent plus de dix fichiers",
      "Parce que les fichiers trop longs sont supprimés du projet par l'IA",
      "Parce que l'IA ne peut prendre en compte qu'une quantité limitée de tokens à la fois",
      "Parce que chaque fichier doit être validé par l'éditeur du modèle avant d'être lu par l'IA"
    ],
    correctAnswer: 2,
    explanation: "Tout ce que l'IA lit (messages, fichiers, résultats de commandes) est découpé en tokens qui occupent le contexte. Au-delà de sa capacité, elle ne peut pas tout prendre en compte : il faut cibler et découper.",
    glossary: 'Contexte (context window)'
  },
  {
    id: 't1-24', difficulty: 3,
    text: "Vous demandez à l'IA la date du jour et la version actuelle d'un framework. Pourquoi sa réponse peut-elle être fausse ?",
    options: [
      "Parce que l'IA arrondit volontairement les dates pour protéger la vie privée",
      "Parce que l'IA confond systématiquement les versions des frameworks récents",
      "Parce que les frameworks interdisent aux IA de communiquer leur version",
      "Parce que ses connaissances s'arrêtent à la date de fin de son entraînement"
    ],
    correctAnswer: 3,
    explanation: "Sans outil de recherche, le modèle ne connaît que ce qu'il a appris jusqu'à sa date de coupure. Les informations récentes doivent être vérifiées ou fournies dans le contexte.",
    glossary: 'Hallucination IA'
  },
  {
    id: 't1-25', difficulty: 2,
    text: "Quel avantage apporte un agent de code par rapport à un copier-coller de code depuis un chat ?",
    options: [
      "Il applique lui-même les changements dans les bons fichiers et peut les tester",
      "Il garantit que le code produit ne contiendra jamais aucune erreur",
      "Il évite d'avoir à décrire précisément ce que vous voulez obtenir dans l'application",
      "Il supprime le besoin d'enregistrer des versions du code avec Git"
    ],
    correctAnswer: 0,
    explanation: "L'agent travaille directement dans le projet : il modifie les bons fichiers, lance l'application et lit les erreurs. Il peut toujours se tromper, d'où l'importance de tester.",
    glossary: 'Agent de code'
  },
  {
    id: 't1-26', difficulty: 2,
    text: "Dans un fichier de consignes lu par l'agent à chaque session, quelle information est la plus utile ?",
    options: [
      "L'historique détaillé de toutes les conversations passées avec l'agent",
      "Les conventions du projet : stack, commandes utiles, règles à respecter",
      "La liste complète des tokens consommés depuis le début du projet",
      "Les identifiants de connexion aux services utilisés par l'application"
    ],
    correctAnswer: 1,
    explanation: "Un fichier de consignes doit rester court et contenir ce qui sert à chaque session : stack, organisation, commandes, règles. Jamais de mots de passe ni de clés secrètes.",
    glossary: 'AGENTS.md'
  },
  {
    id: 't1-27', difficulty: 3,
    text: "Pourquoi un agent de code peut-il « tourner en rond » sur un même bug pendant plusieurs tentatives ?",
    options: [
      "Parce qu'il a atteint le nombre maximal de corrections autorisées par jour",
      "Parce qu'il corrige volontairement le bug de façon partielle à chaque tentative",
      "Parce qu'il manque d'informations sur la cause réelle et reproduit la même hypothèse",
      "Parce que les bugs ne peuvent être corrigés que par un développeur humain"
    ],
    correctAnswer: 2,
    explanation: "Sans nouvel élément (message d'erreur précis, étapes pour reproduire, documentation), l'agent reformule la même piste. Il faut changer de stratégie plutôt que répéter la demande.",
    glossary: 'Agent de code'
  },
  {
    id: 't1-28', difficulty: 1,
    text: "Qu'est-ce qu'un prompt ?",
    options: [
      "Le code source final livré par l'IA à la fin du projet",
      "Le message d'erreur affiché quand l'IA ne comprend pas une demande de l'utilisateur",
      "Le paramètre qui fixe la vitesse de réponse du modèle",
      "L'instruction écrite que l'on adresse à une IA pour obtenir un résultat"
    ],
    correctAnswer: 3,
    explanation: "Le prompt est la consigne donnée à l'IA. Sa clarté et sa précision déterminent en grande partie la qualité du résultat.",
    glossary: 'Prompting'
  },
  {
    id: 't1-29', difficulty: 3,
    text: "Pourquoi limiter les dossiers auxquels un agent de code a accès sur votre ordinateur ?",
    options: [
      "Pour réduire le risque qu'il lise ou modifie des fichiers hors du projet",
      "Pour qu'il réponde plus vite en lisant moins de lignes de code",
      "Parce qu'un agent ne sait pas ouvrir plus d'un dossier à la fois",
      "Parce que les fichiers hors du projet ralentissent la connexion internet"
    ],
    correctAnswer: 0,
    explanation: "Un agent agit sur les fichiers auxquels il a accès. Restreindre son périmètre au dossier du projet protège vos autres données d'une modification ou d'une lecture non voulue.",
    glossary: 'Bac à sable (sandboxing)'
  },
  {
    id: 't1-30', difficulty: 2,
    text: "Quel est le principal intérêt d'une plateforme comme Bolt.new, Lovable ou Google AI Studio pour démarrer un projet ?",
    options: [
      "Elle remplace l'hébergeur et la base de données par un seul fichier local",
      "Elle génère rapidement un premier prototype à partir d'une description",
      "Elle garantit un code sécurisé sans aucune vérification de votre part",
      "Elle permet de coder sans IA, à partir de blocs à assembler soi-même"
    ],
    correctAnswer: 1,
    explanation: "Ces plateformes produisent vite une première version visible de l'application. Le projet peut ensuite être repris en local pour un contrôle plus fin du code.",
    glossary: 'Bolt.new'
  },
  {
    id: 't1-31', difficulty: 2,
    text: "Comment un agent de code peut-il retrouver où se trouve une fonctionnalité dans un projet qu'il découvre ?",
    options: [
      "En demandant le nom de chaque fichier au premier utilisateur de l'application",
      "En consultant une base de données mondiale de tous les projets publiés",
      "En recherchant dans les fichiers du projet les noms et textes associés",
      "En réécrivant entièrement le projet pour connaître l'emplacement de chaque élément"
    ],
    correctAnswer: 2,
    explanation: "L'agent explore le projet avec ses outils de recherche (noms de fichiers, mots-clés, textes affichés à l'écran) avant de modifier le bon endroit.",
    glossary: 'Agent de code'
  },
  {
    id: 't1-32', difficulty: 3,
    text: "Vous demandez à l'IA de « rendre l'application plus rapide » sans autre précision. Quel risque principal ?",
    options: [
      "L'IA refuse la demande, car la performance n'est pas de son ressort",
      "L'IA supprime automatiquement les images de l'application",
      "L'IA met l'application en ligne avant d'avoir terminé les changements",
      "L'IA modifie de nombreux fichiers selon sa propre idée de « rapide »"
    ],
    correctAnswer: 3,
    explanation: "Une demande vague laisse l'IA choisir seule le périmètre. Elle peut alors faire des changements larges et risqués. Il faut préciser l'écran, le symptôme et ce qu'il ne faut pas toucher.",
    glossary: 'Prompt engineering'
  },
  {
    id: 't1-33', difficulty: 2,
    text: "Vous voulez que l'IA teste elle-même le parcours d'inscription de votre application en ligne, comme le ferait un utilisateur. Quel type d'outil le permet ?",
    options: [
      "Un agent qui pilote un navigateur : il clique, remplit les champs et lit les pages",
      "Un modèle de génération d'images qui analyse le logo de l'application",
      "Un correcteur orthographique intégré à l'éditeur de code du projet",
      "Un service d'hébergement qui redéploie le site à chaque modification"
    ],
    correctAnswer: 0,
    explanation: "Un browser agent ouvre un vrai navigateur et enchaîne les actions d'un utilisateur (clics, saisies, lecture des pages). Il permet de tester un parcours de bout en bout, mais ses constats restent à vérifier.",
    glossary: 'Browser agent'
  }
];
