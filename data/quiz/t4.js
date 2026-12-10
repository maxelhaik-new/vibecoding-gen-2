// T4 — Déploiement
export default [
  {
    id: 't4-01', difficulty: 1,
    text: "Quelle commande Git permet de récupérer sur votre ordinateur un projet hébergé sur GitHub ?",
    options: [
      "git commit",
      "git clone",
      "git status",
      "git branch"
    ],
    correctAnswer: 1,
    explanation: "git clone copie un dépôt distant (par exemple sur GitHub) sur votre ordinateur, avec tout son historique. C'est la première étape pour travailler en local.",
    glossary: 'Dépôt Git (repository)'
  },
  {
    id: 't4-02', difficulty: 1,
    text: "Que montre la commande git status ?",
    options: [
      "La liste des utilisateurs inscrits sur l'application en ligne",
      "L'état de la mise en ligne sur l'hébergeur",
      "Les fichiers modifiés et ceux prêts à être enregistrés",
      "Le temps de chargement de l'application"
    ],
    correctAnswer: 2,
    explanation: "git status fait le point sur votre copie locale : fichiers modifiés, nouveaux fichiers, fichiers prêts pour le prochain commit.",
    glossary: 'Git'
  },
  {
    id: 't4-03', difficulty: 2,
    text: "Pourquoi créer une branche Git pour développer une nouvelle fonctionnalité ?",
    options: [
      "Pour que la fonctionnalité soit mise en ligne immédiatement, sans étape de validation",
      "Pour doubler la vitesse d'exécution de l'application",
      "Pour supprimer l'historique des versions précédentes",
      "Pour travailler sans toucher à la version principale qui fonctionne"
    ],
    correctAnswer: 3,
    explanation: "Une branche isole un travail en cours. La branche principale reste stable ; on y intègre la fonctionnalité une fois testée.",
    glossary: 'Branche Git'
  },
  {
    id: 't4-04', difficulty: 1,
    text: "Lequel de ces messages de commit est le plus utile ?",
    options: [
      "« Ajout du filtre par statut sur la liste des tâches »",
      "« Correction de plein de choses dans l'application »",
      "« Nouvelle version, voir le détail dans la conversation »",
      "« Ça marche enfin, après plusieurs essais »"
    ],
    correctAnswer: 0,
    explanation: "Un bon message décrit ce qui a changé. Il permet de retrouver rapidement une version précise dans l'historique.",
    glossary: 'Commit'
  },
  {
    id: 't4-05', difficulty: 2,
    text: "À quel rythme est-il conseillé d'enregistrer des versions de son code avec Git ?",
    options: [
      "Une seule fois, à la fin du projet, pour garder un historique propre",
      "Après chaque étape qui fonctionne, avec un message clair",
      "Uniquement quand un bug apparaît en production",
      "Une fois par mois, à date fixe"
    ],
    correctAnswer: 1,
    explanation: "Des enregistrements fréquents à chaque étape fonctionnelle créent autant de points de retour possibles et un historique lisible.",
    glossary: 'Commit'
  },
  {
    id: 't4-06', difficulty: 2,
    text: "Après avoir cloné un projet JavaScript, que faut-il généralement faire avant de le lancer ?",
    options: [
      "Supprimer le fichier package.json, recréé automatiquement au lancement",
      "Mettre le projet en ligne sur Vercel",
      "Installer les dépendances, par exemple avec npm install",
      "Renommer tous les fichiers du projet"
    ],
    correctAnswer: 2,
    explanation: "Les librairies utilisées ne sont pas stockées dans le dépôt. npm install les télécharge d'après la liste du fichier package.json.",
    glossary: 'Node.js'
  },
  {
    id: 't4-07', difficulty: 2,
    text: "Quel est le rôle du package.json dans un projet JavaScript ?",
    options: [
      "À stocker les données des utilisateurs de l'application",
      "À enregistrer l'historique des conversations avec l'IA",
      "À contenir les mots de passe des services externes",
      "À décrire le projet, ses dépendances et ses commandes"
    ],
    correctAnswer: 3,
    explanation: "package.json liste les librairies nécessaires et les commandes du projet (démarrage, build…). C'est un fichier de configuration central.",
    glossary: 'Node.js'
  },
  {
    id: 't4-08', difficulty: 1,
    text: "Votre application tourne sur http://localhost:5173. Qui peut l'ouvrir ?",
    options: [
      "Uniquement vous, sur votre ordinateur",
      "Tous les internautes qui connaissent l'adresse",
      "Les utilisateurs inscrits dans Supabase",
      "Les membres de votre équipe sur GitHub"
    ],
    correctAnswer: 0,
    explanation: "localhost désigne votre propre machine. L'application n'est accessible aux autres qu'une fois déployée sur un hébergeur.",
    glossary: 'Localhost & port réseau'
  },
  {
    id: 't4-09', difficulty: 2,
    text: "Vous ajoutez une variable d'environnement dans Vercel, mais le site en ligne ne la prend pas en compte. Que faire ?",
    options: [
      "Vider le cache de votre navigateur, sans rien changer d'autre au projet",
      "Redéployer l'application pour qu'elle intègre la nouvelle variable",
      "Ajouter la variable dans le fichier README du projet",
      "Supprimer le projet Vercel et en créer un nouveau"
    ],
    correctAnswer: 1,
    explanation: "Les variables d'environnement sont lues lors du déploiement. Une variable ajoutée après coup nécessite un nouveau déploiement.",
    glossary: "Variable d'environnement"
  },
  {
    id: 't4-10', difficulty: 2,
    text: "Le déploiement échoue sur Vercel. Où chercher la cause en premier ?",
    options: [
      "Dans les paramètres du nom de domaine",
      "Dans le tableau des utilisateurs de Supabase",
      "Dans les logs de build du déploiement",
      "Dans l'historique de votre navigateur"
    ],
    correctAnswer: 2,
    explanation: "Les logs de build indiquent l'étape et le message d'erreur qui ont bloqué la mise en ligne. C'est l'information à transmettre à l'IA pour corriger.",
    glossary: "Logs d'erreur"
  },
  {
    id: 't4-11', difficulty: 3,
    text: "L'application fonctionne en local mais le build échoue en ligne sur un import de fichier. Quelle cause fréquente vérifier ?",
    options: [
      "Une connexion internet trop lente au moment de l'envoi du déploiement à Vercel",
      "Une base de données trop volumineuse pour l'hébergeur",
      "Un nombre trop élevé de commits dans le dépôt",
      "Une différence de majuscules entre le nom du fichier et son import"
    ],
    correctAnswer: 3,
    explanation: "Votre ordinateur peut ignorer la casse des noms de fichiers, contrairement aux serveurs de build. « Header.js » et « header.js » y sont deux fichiers différents.",
    glossary: 'Vercel'
  },
  {
    id: 't4-12', difficulty: 2,
    text: "Une nouvelle version mise en ligne casse l'application. Quelle solution permet de rétablir rapidement le site ?",
    options: [
      "Remettre en production un déploiement précédent depuis l'hébergeur",
      "Supprimer la base de données et la recréer",
      "Désactiver le nom de domaine en attendant la correction complète du code",
      "Demander aux utilisateurs de vider leur cache"
    ],
    correctAnswer: 0,
    explanation: "Les hébergeurs comme Vercel conservent les déploiements précédents. On peut en remettre un en ligne le temps de corriger le problème.",
    glossary: 'Rollback'
  },
  {
    id: 't4-13', difficulty: 1,
    text: "Quelle est la différence entre le front-end et le back-end d'une application ?",
    options: [
      "Le front-end est le code écrit par l'IA, le back-end celui écrit à la main par un développeur",
      "Le front-end s'affiche dans le navigateur, le back-end traite les données sur un serveur",
      "Le front-end est la version mobile, le back-end la version ordinateur",
      "Le front-end est gratuit, le back-end est payant"
    ],
    correctAnswer: 1,
    explanation: "Le front-end est l'interface que l'utilisateur voit et manipule. Le back-end gère les données, la logique et les accès, côté serveur.",
    glossary: 'Front-end'
  },
  {
    id: 't4-14', difficulty: 2,
    text: "Qu'est-ce qu'un endpoint d'API ?",
    options: [
      "Le dernier écran du parcours utilisateur, celui où l'action principale se termine",
      "Le fichier qui contient toutes les couleurs de l'interface",
      "Une adresse précise d'une API, à laquelle on envoie une requête",
      "La date d'expiration d'une clé d'API"
    ],
    correctAnswer: 2,
    explanation: "Un endpoint est une URL d'API dédiée à une opération : par exemple obtenir la météo d'une ville ou créer une commande.",
    glossary: 'Endpoint'
  },
  {
    id: 't4-15', difficulty: 2,
    text: "Dans quel format la plupart des API web renvoient-elles leurs données ?",
    options: [
      "PDF",
      "HTML",
      "MP4",
      "JSON"
    ],
    correctAnswer: 3,
    explanation: "JSON est un format texte structuré (clés et valeurs), lisible par les humains et facile à exploiter dans une application.",
    glossary: 'JSON (JavaScript Object Notation)'
  },
  {
    id: 't4-16', difficulty: 2,
    text: "Une requête vers une API renvoie le code 401. Que signifie-t-il ?",
    options: [
      "La requête n'est pas authentifiée : clé ou connexion manquante ou invalide",
      "La ressource demandée n'existe pas à cette adresse sur le serveur de l'API",
      "La requête a réussi et les données sont renvoyées",
      "Le serveur a rencontré une erreur interne"
    ],
    correctAnswer: 0,
    explanation: "401 signifie « non autorisé » : il manque une authentification valide. 404 indique une ressource introuvable, 500 une erreur du serveur, 200 un succès.",
    glossary: 'HTTP / HTTPS'
  },
  {
    id: 't4-17', difficulty: 2,
    text: "Une page de votre application affiche une erreur 404. Que signifie ce code ?",
    options: [
      "Le serveur est surchargé et refuse les nouvelles connexions",
      "L'adresse demandée ne correspond à aucune page ou ressource",
      "L'utilisateur n'a pas les droits pour voir la page",
      "La page est en cours de mise à jour par l'hébergeur"
    ],
    correctAnswer: 1,
    explanation: "404 signifie « introuvable ». La cause est souvent une adresse mal écrite, une page renommée ou une configuration de routes incomplète.",
    glossary: 'HTTP / HTTPS'
  },
  {
    id: 't4-18', difficulty: 2,
    text: "Dans une table de base de données, à quoi sert la clé primaire ?",
    options: [
      "À chiffrer le contenu de la table",
      "À trier les lignes par ordre alphabétique",
      "À identifier chaque ligne de façon unique",
      "À donner accès à la table depuis l'extérieur"
    ],
    correctAnswer: 2,
    explanation: "La clé primaire (souvent une colonne id) distingue chaque ligne de toutes les autres. Elle sert aussi de référence pour relier les tables entre elles.",
  },
  {
    id: 't4-19', difficulty: 3,
    text: "Une application gère des commandes et des produits : une commande contient plusieurs produits, un produit figure dans plusieurs commandes. Comment modéliser ce lien ?",
    options: [
      "Une colonne produits dans la table des commandes, avec les noms séparés par des virgules",
      "Une seule table qui contient à la fois les commandes et les produits",
      "Une colonne commande dans la table des produits, qui contient la dernière commande",
      "Une table intermédiaire qui associe une commande à un produit sur chaque ligne"
    ],
    correctAnswer: 3,
    explanation: "Une relation « plusieurs à plusieurs » se modélise avec une table de liaison (commande_id, produit_id). Chaque ligne associe une commande à un produit.",
  },
  {
    id: 't4-20', difficulty: 2,
    text: "Que doit contenir le README d'un projet ?",
    options: [
      "Les instructions d'installation, de configuration et d'utilisation du projet",
      "Les mots de passe nécessaires pour accéder à la base de données et à l'hébergeur",
      "L'historique complet des conversations avec l'IA",
      "La liste des utilisateurs inscrits sur l'application"
    ],
    correctAnswer: 0,
    explanation: "Le README permet à une autre personne (ou à vous plus tard) d'installer, configurer et lancer le projet. Il ne contient jamais de secret.",
    glossary: 'README'
  },
  {
    id: 't4-21', difficulty: 2,
    text: "Pourquoi organiser l'interface en composants réutilisables ?",
    options: [
      "Pour que chaque page charge davantage de fichiers séparés depuis le serveur web",
      "Pour modifier un élément à un seul endroit et garder une interface cohérente",
      "Pour empêcher l'IA de modifier l'interface",
      "Pour rendre le code illisible aux concurrents"
    ],
    correctAnswer: 1,
    explanation: "Un composant (bouton, carte, en-tête) écrit une fois et réutilisé partout évite les doublons : une correction s'applique à toute l'application.",
    glossary: 'Composant UI'
  },
  {
    id: 't4-22', difficulty: 2,
    text: "Pourquoi séparer le code, la documentation et la configuration dans des dossiers distincts ?",
    options: [
      "Parce que l'hébergeur refuse les projets à un seul dossier",
      "Parce que Git ne peut enregistrer que trois dossiers par projet",
      "Pour que le projet reste lisible et reprenable par une autre personne",
      "Pour que l'application se charge plus vite chez les utilisateurs"
    ],
    correctAnswer: 2,
    explanation: "Une arborescence claire et des noms explicites permettent à un tiers, ou à un agent IA, de comprendre et reprendre le projet rapidement.",
  },
  {
    id: 't4-23', difficulty: 2,
    text: "Après une mise en ligne, vous ne voyez pas vos derniers changements, alors que le déploiement a réussi. Quelle vérification simple faire d'abord ?",
    options: [
      "Recréer le dépôt GitHub du projet et relancer un déploiement complet",
      "Changer de nom de domaine",
      "Supprimer tous les commits récents",
      "Recharger la page sans le cache, ou l'ouvrir en navigation privée"
    ],
    correctAnswer: 3,
    explanation: "Le navigateur peut garder une ancienne version en cache. Un rechargement forcé ou une fenêtre privée montre la version réellement en ligne.",
  },
  {
    id: 't4-24', difficulty: 2,
    text: "Comment vérifier qu'une application est utilisable sur téléphone ?",
    options: [
      "La tester sur un vrai téléphone ou en mode d'affichage mobile du navigateur",
      "Réduire la taille de toutes les polices de moitié",
      "Vérifier uniquement que le site s'ouvre sur un grand écran",
      "Demander à l'hébergeur de créer et publier automatiquement une version mobile du site"
    ],
    correctAnswer: 0,
    explanation: "Une interface responsive s'adapte à la taille de l'écran. Il faut la tester en conditions mobiles : lisibilité, boutons faciles à toucher, pas de défilement horizontal.",
    glossary: 'Responsive design'
  },
  {
    id: 't4-25', difficulty: 2,
    text: "Qu'apporte un déploiement de prévisualisation (preview) créé pour une branche ?",
    options: [
      "Il remplace la version en ligne dès qu'il est créé",
      "Il permet de tester une version en ligne sans toucher au site principal",
      "Il supprime la branche une fois le test terminé",
      "Il est réservé aux projets payants des grandes entreprises sur l'offre la plus chère"
    ],
    correctAnswer: 1,
    explanation: "Une prévisualisation publie une version de test à une adresse séparée. On valide les changements avant de les intégrer à la branche principale.",
    glossary: 'Branche Git'
  },
  {
    id: 't4-26', difficulty: 2,
    text: "Vous voulez relier votre propre nom de domaine à l'application hébergée. Où se fait le réglage ?",
    options: [
      "Dans le fichier README du projet",
      "Dans les règles d'accès de la base de données, rubrique « domaines autorisés »",
      "Chez le fournisseur du domaine (DNS) et dans les réglages de l'hébergeur",
      "Dans le fichier package.json"
    ],
    correctAnswer: 2,
    explanation: "Le domaine doit pointer vers l'hébergeur via des enregistrements DNS, et l'hébergeur doit connaître ce domaine pour servir l'application (avec HTTPS).",
    glossary: 'Nom de domaine / DNS'
  },
  {
    id: 't4-27', difficulty: 3,
    text: "Deux personnes ont modifié la même ligne d'un fichier et Git signale un conflit. Que faut-il faire ?",
    options: [
      "Supprimer le dépôt et repartir d'une copie vierge",
      "Ignorer le message : Git choisira automatiquement la meilleure des deux versions",
      "Annuler les deux modifications et recommencer plus tard",
      "Choisir ou combiner les deux versions, puis enregistrer le résultat"
    ],
    correctAnswer: 3,
    explanation: "Git ne peut pas décider seul entre deux modifications concurrentes. Il faut trancher dans le fichier, tester, puis enregistrer la version résolue.",
    glossary: 'Git'
  },
  {
    id: 't4-28', difficulty: 2,
    text: "Un projet a été créé sur une plateforme web d'IA. Comment le reprendre en local avec un agent de code ?",
    options: [
      "L'exporter vers GitHub, puis le cloner sur votre ordinateur",
      "Faire des captures d'écran de chaque page et les donner à l'agent",
      "Recopier le code à la main, fichier par fichier",
      "Le mettre en ligne, puis le télécharger depuis l'adresse publique"
    ],
    correctAnswer: 0,
    explanation: "Passer par un dépôt GitHub garde le code complet et son historique. Le clonage en local permet ensuite de continuer avec un agent ou un IDE.",
    glossary: 'GitHub'
  },
  {
    id: 't4-29', difficulty: 2,
    text: "Pourquoi documenter la procédure de déploiement de votre application ?",
    options: [
      "Parce que l'hébergeur facture moins cher les projets accompagnés d'une documentation",
      "Pour qu'une autre personne puisse remettre l'application en ligne sans vous",
      "Pour empêcher l'hébergeur de modifier vos réglages",
      "Parce que Git refuse les projets sans documentation"
    ],
    correctAnswer: 1,
    explanation: "Plateforme utilisée, variables d'environnement, étapes et commandes : une procédure écrite rend le déploiement reproductible et transmissible.",
    glossary: 'README'
  },
  {
    id: 't4-30', difficulty: 3,
    text: "Dans un projet JavaScript, à quoi sert généralement la commande npm run build ?",
    options: [
      "À créer une nouvelle branche Git pour développer la prochaine fonctionnalité du projet",
      "À installer un serveur de base de données sur votre ordinateur",
      "À produire la version optimisée de l'application, prête à être mise en ligne",
      "À supprimer les fichiers inutilisés du dépôt GitHub"
    ],
    correctAnswer: 2,
    explanation: "Le build transforme le code source en fichiers optimisés pour la production. C'est aussi l'étape que l'hébergeur exécute à chaque déploiement : un build qui échoue en local échouera en ligne.",
    glossary: 'Node.js'
  },
  {
    id: 't4-31', difficulty: 2,
    text: "Après avoir travaillé sur un autre ordinateur, vous reprenez le projet sur le vôtre. Que faire avant de modifier le code ?",
    options: [
      "Supprimer le dossier local et recommencer le projet",
      "Faire immédiatement un nouveau commit sans rien changer",
      "Modifier directement le code, Git fusionnera tout seul plus tard",
      "Récupérer la dernière version depuis GitHub"
    ],
    correctAnswer: 3,
    explanation: "Récupérer d'abord les changements distants (git pull) évite de travailler sur une version périmée et limite les conflits.",
    glossary: 'Git'
  },
  {
    id: 't4-32', difficulty: 2,
    text: "Pourquoi utiliser Supabase Auth plutôt que coder soi-même un système de connexion ?",
    options: [
      "Pour s'appuyer sur un service éprouvé qui gère comptes, sessions et sécurité",
      "Parce que Supabase Auth interdit les mots de passe",
      "Pour que tous les utilisateurs partagent le même compte",
      "Parce qu'un système de connexion développé soi-même est interdit par la réglementation"
    ],
    correctAnswer: 0,
    explanation: "Un service d'authentification gère les points délicats (stockage des mots de passe, sessions, réinitialisation) mieux qu'une solution improvisée.",
    glossary: 'Supabase'
  }
];
