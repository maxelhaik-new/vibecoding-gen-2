// T3 — Sécurité (dont RGPD)
export default [
  {
    id: 't3-01', difficulty: 2,
    text: "Une clé placée dans le code exécuté par le navigateur est-elle protégée ?",
    options: [
      "Oui, si le fichier qui la contient porte un nom difficile à deviner",
      "Oui, à condition que le site utilise HTTPS",
      "Non : tout visiteur peut la lire avec les outils du navigateur",
      "Non, sauf si la clé est écrite en majuscules dans le code"
    ],
    correctAnswer: 2,
    explanation: "Tout ce qui est envoyé au navigateur est lisible par le visiteur. Une clé secrète ne doit jamais se trouver dans le code front-end.",
    glossary: 'Front-end'
  },
  {
    id: 't3-02', difficulty: 3,
    text: "Dans Supabase, quelle différence entre la clé publique (anon) et la clé service_role ?",
    options: [
      "La clé anon peut être utilisée côté navigateur ; la clé service_role contourne la RLS et reste secrète",
      "La clé anon est réservée aux administrateurs de la base ; la clé service_role est destinée aux visiteurs du site",
      "Les deux clés donnent exactement les mêmes droits, seule leur durée de validité change",
      "La clé service_role sert uniquement à envoyer des e-mails de confirmation d'inscription"
    ],
    correctAnswer: 0,
    explanation: "La clé anon est prévue pour le front-end : ce sont les règles RLS qui protègent les données. La clé service_role ignore ces règles ; elle ne doit vivre que côté serveur.",
    glossary: 'Supabase'
  },
  {
    id: 't3-03', difficulty: 2,
    text: "Une utilisatrice voit dans l'application les tâches créées par les autres utilisateurs. Quelle est la cause la plus probable ?",
    options: [
      "Le site n'utilise pas un nom de domaine personnalisé",
      "La table n'a pas de règle RLS limitant chaque utilisateur à ses lignes",
      "L'utilisatrice s'est connectée depuis un téléphone au lieu d'un ordinateur",
      "La base de données contient trop de lignes pour être filtrée"
    ],
    correctAnswer: 1,
    explanation: "Sans règle d'accès par utilisateur (RLS), une requête peut renvoyer toutes les lignes. C'est une fuite de données entre comptes.",
    glossary: 'RLS (Row Level Security)'
  },
  {
    id: 't3-04', difficulty: 3,
    text: "Vous activez la RLS sur une table sans écrire aucune règle. Que se passe-t-il pour les utilisateurs de l'application ?",
    options: [
      "Ils voient toutes les lignes, comme avant l'activation",
      "Ils voient uniquement les lignes créées dans la dernière heure",
      "Ils ne voient plus aucune ligne de la table",
      "Ils voient les lignes, mais sans pouvoir les modifier"
    ],
    correctAnswer: 2,
    explanation: "Une fois la RLS activée, tout accès est refusé par défaut tant qu'aucune règle ne l'autorise. Une liste vide après activation signale souvent une règle manquante.",
    glossary: 'RLS (Row Level Security)'
  },
  {
    id: 't3-05', difficulty: 3,
    text: "Que signifie une règle RLS du type « auth.uid() = user_id » ?",
    options: [
      "Seuls les administrateurs peuvent lire les lignes de la table",
      "Chaque utilisateur doit saisir son identifiant avant chaque requête",
      "Les lignes sont visibles par tout utilisateur qui connaît leur identifiant",
      "L'utilisateur connecté n'accède qu'aux lignes dont il est le propriétaire"
    ],
    correctAnswer: 3,
    explanation: "auth.uid() renvoie l'identifiant de l'utilisateur connecté. La règle compare cet identifiant au propriétaire de la ligne : chacun n'accède qu'à ses données.",
    glossary: 'RLS (Row Level Security)'
  },
  {
    id: 't3-06', difficulty: 2,
    text: "La page /admin est masquée dans le menu, mais accessible en tapant son adresse. Que faut-il faire ?",
    options: [
      "Protéger la page par une vérification de connexion et de droits",
      "Changer l'adresse de la page pour un nom plus difficile à deviner",
      "Retirer le lien de la page d'accueil et du pied de page",
      "Afficher un message demandant aux visiteurs de ne pas y aller"
    ],
    correctAnswer: 0,
    explanation: "Masquer un lien ne protège rien. Une route privée doit vérifier que l'utilisateur est connecté et autorisé, et les données doivent être protégées côté base.",
    glossary: 'Authentification / autorisation'
  },
  {
    id: 't3-07', difficulty: 2,
    text: "Pourquoi cacher un bouton « Supprimer » aux non-administrateurs ne suffit-il pas à protéger les données ?",
    options: [
      "Parce que les boutons cachés ralentissent l'affichage de la page",
      "Parce qu'une requête peut être envoyée sans passer par le bouton",
      "Parce que le bouton réapparaît automatiquement après une mise à jour",
      "Parce que les administrateurs ne voient plus le bouton non plus"
    ],
    correctAnswer: 1,
    explanation: "L'interface n'est qu'une porte d'entrée parmi d'autres. Les droits doivent être vérifiés côté serveur ou base de données, là où l'action s'exécute.",
    glossary: 'Authentification / autorisation'
  },
  {
    id: 't3-08', difficulty: 1,
    text: "Que garantit le protocole HTTPS ?",
    options: [
      "Que l'application ne contient aucune faille de sécurité",
      "Que les données de la base sont sauvegardées chaque jour",
      "Que les échanges entre le navigateur et le serveur sont chiffrés",
      "Que seuls les utilisateurs connectés peuvent ouvrir le site"
    ],
    correctAnswer: 2,
    explanation: "HTTPS chiffre les échanges : un tiers ne peut ni lire ni modifier les données en transit. Il ne protège pas contre les failles de l'application elle-même.",
    glossary: 'HTTP / HTTPS'
  },
  {
    id: 't3-09', difficulty: 2,
    text: "Comment les mots de passe des utilisateurs doivent-ils être stockés ?",
    options: [
      "En clair, dans une table de la base accessible uniquement aux administrateurs du site",
      "Dans un fichier texte sur le serveur, à côté du code",
      "Dans le stockage du navigateur de chaque utilisateur",
      "Jamais en clair : le service d'authentification les conserve sous forme hachée"
    ],
    correctAnswer: 3,
    explanation: "Un mot de passe ne doit jamais être lisible, même par l'équipe. Un service d'authentification (comme Supabase Auth) gère leur stockage sécurisé.",
    glossary: 'Authentification / autorisation'
  },
  {
    id: 't3-10', difficulty: 2,
    text: "En quoi consiste une injection SQL ?",
    options: [
      "Insérer du code malveillant dans une saisie pour manipuler la base de données",
      "Ajouter une nouvelle table à la base depuis l'interface de Supabase",
      "Importer un fichier CSV volumineux dans une table existante",
      "Copier toute la base de données d'un projet Supabase vers un autre projet de test"
    ],
    correctAnswer: 0,
    explanation: "Si une saisie est insérée telle quelle dans une requête, un attaquant peut la détourner. Les requêtes paramétrées et les outils comme le client Supabase évitent ce risque.",
    glossary: 'Injection SQL'
  },
  {
    id: 't3-11', difficulty: 2,
    text: "Pourquoi vérifier les données d'un formulaire côté serveur, même si le navigateur les contrôle déjà ?",
    options: [
      "Parce que les contrôles du navigateur ralentissent la saisie",
      "Parce que les contrôles du navigateur peuvent être contournés",
      "Parce que le serveur affiche des messages d'erreur plus jolis",
      "Parce que le navigateur ne sait pas contrôler les adresses e-mail"
    ],
    correctAnswer: 1,
    explanation: "Le contrôle dans le navigateur améliore le confort de saisie, mais un attaquant peut l'ignorer. La vérification qui protège réellement se fait côté serveur ou base.",
    glossary: 'Back-end'
  },
  {
    id: 't3-12', difficulty: 1,
    text: "Au sens du RGPD, laquelle de ces informations est une donnée personnelle ?",
    options: [
      "Le nombre total de visites du site sur un mois",
      "La couleur principale choisie pour l'interface",
      "L'adresse e-mail d'un utilisateur inscrit",
      "La version du framework utilisé par l'application"
    ],
    correctAnswer: 2,
    explanation: "Une donnée personnelle permet d'identifier une personne, directement ou indirectement : nom, e-mail, téléphone, adresse IP, identifiant de compte…",
    glossary: 'RGPD'
  },
  {
    id: 't3-13', difficulty: 2,
    text: "Votre formulaire d'inscription demande la date de naissance, alors que l'application n'en a pas besoin. Quel principe du RGPD n'est pas respecté ?",
    options: [
      "Le principe de portabilité des données",
      "Le principe de limitation de la durée de conservation",
      "Le principe de sécurité des transferts",
      "Le principe de minimisation des données"
    ],
    correctAnswer: 3,
    explanation: "La minimisation impose de ne collecter que les données nécessaires à la finalité annoncée. Une donnée inutile est un risque sans bénéfice.",
    glossary: 'Minimisation des données'
  },
  {
    id: 't3-14', difficulty: 2,
    text: "Un utilisateur demande la suppression de son compte et de ses données. Que prévoit le RGPD ?",
    options: [
      "Ses données doivent être effacées, sauf obligation légale de conservation",
      "Sa demande peut être ignorée si le compte a plus d'un an",
      "Ses données doivent être conservées pour améliorer l'application et entraîner ses modèles",
      "Il doit payer des frais pour que ses données soient supprimées"
    ],
    correctAnswer: 0,
    explanation: "Le droit à l'effacement permet à une personne d'obtenir la suppression de ses données. L'application doit prévoir un moyen de traiter ces demandes.",
    glossary: 'RGPD'
  },
  {
    id: 't3-15', difficulty: 2,
    text: "Votre site dépose des cookies de mesure d'audience publicitaire. Que faut-il obtenir de l'utilisateur ?",
    options: [
      "Rien, tant que le site reste gratuit et sans publicité affichée",
      "Son consentement préalable, avec la possibilité de refuser facilement",
      "Une copie de sa pièce d'identité",
      "Son accord écrit et signé, envoyé par courrier postal avec accusé de réception"
    ],
    correctAnswer: 1,
    explanation: "Les cookies non essentiels (publicité, suivi) nécessitent un consentement libre et préalable. Refuser doit être aussi simple qu'accepter.",
    glossary: 'RGPD'
  },
  {
    id: 't3-16', difficulty: 2,
    text: "Que doit indiquer une politique de confidentialité à vos utilisateurs ?",
    options: [
      "Le code source complet de l'application, ses dépendances et les adresses de ses serveurs",
      "Les tarifs de l'hébergeur et de la base de données",
      "Les données collectées, leur usage, leur durée de conservation et vos droits",
      "La liste des bugs connus et la date de leur correction"
    ],
    correctAnswer: 2,
    explanation: "Le RGPD impose la transparence : les personnes doivent savoir quelles données sont collectées, pourquoi, combien de temps et comment exercer leurs droits.",
    glossary: 'RGPD'
  },
  {
    id: 't3-17', difficulty: 2,
    text: "Pour tester votre application, quelles données utiliser de préférence ?",
    options: [
      "Les vraies données de vos clients, pour un test réaliste",
      "Les données personnelles de vos collègues, avec leur mot de passe",
      "Une copie de la base d'une autre entreprise trouvée en ligne",
      "Des données fictives créées pour l'occasion"
    ],
    correctAnswer: 3,
    explanation: "Des données fictives permettent de tester sans exposer de vraies personnes. Utiliser de vraies données en test multiplie les risques de fuite.",
  },
  {
    id: 't3-18', difficulty: 2,
    text: "Vous voulez faire analyser un fichier de clients réels par un assistant IA grand public. Quel est le risque principal ?",
    options: [
      "Transmettre des données personnelles à un tiers sans base légale ni garanties",
      "Obtenir une analyse moins précise et moins complète qu'avec un tableur classique",
      "Dépasser la taille maximale autorisée pour un fichier joint",
      "Recevoir une réponse rédigée dans une autre langue que le français"
    ],
    correctAnswer: 0,
    explanation: "Envoyer des données personnelles à un service externe est un traitement soumis au RGPD. Il faut anonymiser, ou utiliser un service encadré, avec l'accord de son organisation.",
    glossary: 'RGPD'
  },
  {
    id: 't3-19', difficulty: 3,
    text: "Dans un projet Vite, une variable d'environnement préfixée VITE_ est…",
    options: [
      "chiffrée automatiquement avant chaque mise en ligne",
      "intégrée au code envoyé au navigateur, donc visible par tous",
      "accessible uniquement depuis la base de données Supabase",
      "supprimée du projet lors de la mise en ligne sur Vercel"
    ],
    correctAnswer: 1,
    explanation: "Les variables préfixées pour le front-end (VITE_, NEXT_PUBLIC_…) sont copiées dans le code du navigateur. Elles ne doivent jamais contenir de secret.",
    glossary: '.env (.env.local)'
  },
  {
    id: 't3-20', difficulty: 3,
    text: "L'IA propose d'installer un paquet npm au nom inconnu. Quel réflexe de sécurité adopter ?",
    options: [
      "L'installer immédiatement, car l'IA ne propose que des paquets fiables",
      "L'installer, puis le supprimer s'il ralentit l'application",
      "Vérifier qu'il existe vraiment, qu'il est maintenu et largement utilisé",
      "Renommer le paquet avant de l'installer pour éviter les conflits"
    ],
    correctAnswer: 2,
    explanation: "Une IA peut citer un paquet inexistant ou mal orthographié, que des attaquants enregistrent parfois. Vérifier la page officielle du paquet évite d'installer du code malveillant.",
    glossary: 'Dépendance (paquet npm)'
  },
  {
    id: 't3-21', difficulty: 2,
    text: "Pourquoi activer la double authentification sur vos comptes GitHub, Vercel et Supabase ?",
    options: [
      "Pour accélérer les déploiements de l'application après chaque modification",
      "Pour obtenir plus d'espace de stockage gratuit",
      "Pour que l'IA puisse se connecter à votre place",
      "Pour qu'un mot de passe volé ne suffise pas à accéder au compte"
    ],
    correctAnswer: 3,
    explanation: "Ces comptes donnent accès au code, aux données et à la mise en ligne. Un second facteur bloque l'accès même si le mot de passe a fuité.",
  },
  {
    id: 't3-22', difficulty: 2,
    text: "Qu'est-ce que le principe du moindre privilège ?",
    options: [
      "Donner à chaque utilisateur ou service uniquement les droits dont il a besoin",
      "Limiter le nombre d'utilisateurs autorisés à s'inscrire chaque jour sur l'application",
      "Réserver les fonctionnalités avancées aux utilisateurs payants",
      "Supprimer les comptes qui ne se sont pas connectés depuis un mois"
    ],
    correctAnswer: 0,
    explanation: "Moins un compte ou une clé a de droits, moins une erreur ou une fuite peut faire de dégâts. C'est un principe de base de la sécurité.",
  },
  {
    id: 't3-23', difficulty: 2,
    text: "Des utilisateurs déposent des pièces justificatives. Comment configurer leur espace de stockage ?",
    options: [
      "En espace public, pour que les fichiers se chargent plus vite chez tous les utilisateurs",
      "En espace privé, avec des règles donnant accès au seul propriétaire",
      "Dans le dossier du code source, versionné sur GitHub",
      "En pièce jointe d'un e-mail envoyé à l'administrateur"
    ],
    correctAnswer: 1,
    explanation: "Des documents personnels ne doivent pas être accessibles par simple lien. Un espace privé avec des règles par utilisateur protège ces fichiers.",
    glossary: 'Bucket'
  },
  {
    id: 't3-24', difficulty: 3,
    text: "Lors de la création d'une ligne, pourquoi une règle doit-elle vérifier que user_id correspond à l'utilisateur connecté ?",
    options: [
      "Pour que la ligne soit enregistrée plus rapidement dans la table",
      "Pour que l'utilisateur reçoive un e-mail de confirmation",
      "Pour empêcher un utilisateur de créer des lignes au nom d'un autre",
      "Pour limiter la taille des textes saisis dans la ligne"
    ],
    correctAnswer: 2,
    explanation: "Sans cette vérification à l'insertion, un utilisateur malveillant pourrait attribuer des données à un autre compte. Les règles doivent couvrir la lecture comme l'écriture.",
    glossary: 'RLS (Row Level Security)'
  },
  {
    id: 't3-25', difficulty: 2,
    text: "En production, un message d'erreur affiche le détail technique de la requête à la base. Quel est le problème ?",
    options: [
      "Le message est trop long pour être lu sur mobile",
      "Les utilisateurs risquent de recharger la page plusieurs fois de suite en cas d'erreur",
      "Le message doit être traduit en anglais pour être compris",
      "Il révèle des informations utiles à un attaquant sur votre système"
    ],
    correctAnswer: 3,
    explanation: "Les détails techniques (structure des tables, requêtes) doivent rester dans les logs. L'utilisateur reçoit un message simple, sans information exploitable.",
  },
  {
    id: 't3-26', difficulty: 2,
    text: "Avant de mettre une application en ligne, quelle demande à l'agent de code est pertinente pour la sécurité ?",
    options: [
      "Une revue des points sensibles : clés exposées, accès aux données, routes privées",
      "Une réécriture complète du code dans un autre langage",
      "Une suppression de tous les commentaires présents dans le code avant la mise en ligne",
      "Une compression des images pour accélérer l'affichage"
    ],
    correctAnswer: 0,
    explanation: "Une revue ciblée avant la mise en ligne permet de repérer les erreurs courantes. Elle complète vos propres vérifications, elle ne les remplace pas.",
  },
  {
    id: 't3-27', difficulty: 2,
    text: "Pourquoi fixer une limite de dépense sur la clé d'une API payante, comme une API d'IA ?",
    options: [
      "Pour que l'API réponde plus rapidement aux requêtes envoyées par l'application",
      "Pour limiter la facture si la clé est utilisée de façon abusive",
      "Pour obtenir une remise auprès du fournisseur",
      "Pour que la clé reste valable plus longtemps"
    ],
    correctAnswer: 1,
    explanation: "Une clé détournée ou une boucle mal codée peut générer des milliers d'appels. Un plafond de dépense limite les conséquences financières.",
  },
  {
    id: 't3-28', difficulty: 3,
    text: "Votre application utilise Supabase et une API d'IA pour traiter des données d'utilisateurs. Au sens du RGPD, que sont ces services ?",
    options: [
      "Des utilisateurs finaux de l'application",
      "Des responsables de traitement qui assument toutes les obligations à votre place",
      "Des sous-traitants qui traitent des données pour votre compte",
      "Des services non concernés par le RGPD"
    ],
    correctAnswer: 2,
    explanation: "Les services qui traitent des données personnelles pour vous sont des sous-traitants. Vous restez responsable et devez choisir des prestataires offrant des garanties.",
    glossary: 'RGPD'
  },
  {
    id: 't3-29', difficulty: 1,
    text: "Quelle pratique protège le mieux un compte utilisateur de votre application ?",
    options: [
      "Autoriser des mots de passe de quatre caractères pour faciliter et accélérer l'inscription",
      "Afficher le mot de passe en clair pendant la saisie, par défaut",
      "Envoyer le mot de passe par e-mail après chaque connexion",
      "Exiger un mot de passe suffisamment long et proposer sa réinitialisation sécurisée"
    ],
    correctAnswer: 3,
    explanation: "Un mot de passe robuste et une réinitialisation par lien sécurisé sont des bases. Un mot de passe ne doit jamais circuler par e-mail.",
    glossary: 'Authentification / autorisation'
  },
  {
    id: 't3-30', difficulty: 3,
    text: "Un visiteur récupère la clé publique Supabase dans le code du site et interroge directement la base. Qu'est-ce qui l'empêche de lire les données des autres ?",
    options: [
      "Les règles d'accès définies sur chaque table",
      "Le nom de domaine personnalisé du site",
      "La compression des fichiers par l'hébergeur",
      "Le design de la page de connexion"
    ],
    correctAnswer: 0,
    explanation: "La clé publique est faite pour être visible. Ce sont les règles d'accès (RLS) de chaque table qui limitent ce qu'une requête peut lire ou modifier, quel que soit son point de départ.",
    glossary: 'RLS (Row Level Security)'
  },
  {
    id: 't3-31', difficulty: 2,
    text: "Une donnée de santé saisie dans votre application est, au sens du RGPD…",
    options: [
      "une donnée ordinaire, sans règle particulière",
      "une donnée sensible, soumise à des règles renforcées",
      "une donnée publique, librement réutilisable",
      "une donnée technique, hors du champ du RGPD"
    ],
    correctAnswer: 1,
    explanation: "Les données de santé font partie des catégories sensibles : leur traitement est en principe interdit sauf exceptions, avec des mesures de protection renforcées.",
    glossary: 'RGPD'
  },
  {
    id: 't3-32', difficulty: 2,
    text: "Pourquoi éviter de copier une clé secrète dans le fichier de consignes lu par l'agent de code ?",
    options: [
      "Parce que l'agent ne sait pas lire les clés secrètes",
      "Parce que les clés ralentissent la lecture du fichier",
      "Parce que ce fichier est versionné et partagé avec le code du projet",
      "Parce que l'agent supprime automatiquement toutes les clés qu'il trouve dans un fichier"
    ],
    correctAnswer: 2,
    explanation: "Les fichiers de consignes sont enregistrés avec le code et peuvent être publiés. Les secrets restent dans des fichiers ignorés par Git ou dans les réglages des services.",
    glossary: 'AGENTS.md'
  }
];
