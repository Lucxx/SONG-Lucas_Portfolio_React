// Les 6 blocs de compétences du BTS SIO (colonnes du tableau)
export const competences = [
    {
        title: 'Gérer le patrimoine informatique',
        details: [
            'Recenser et identifier les ressources numériques',
            'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique',
            'Mettre en place et vérifier les niveaux d’habilitation associés à un service',
            'Vérifier les conditions de la continuité d’un service informatique',
            'Gérer des sauvegardes',
            'Vérifier le respect des règles d’utilisation des ressources numériques',
        ],
    },
    {
        title: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
        details: [
            'Collecter, suivre et orienter des demandes',
            'Traiter des demandes concernant les services réseau et système, applicatifs',
            'Traiter des demandes concernant les applications',
        ],
    },
    {
        title: 'Développer la présence en ligne de l’organisation',
        details: [
            'Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques',
            'Référencer les services en ligne de l’organisation et mesurer leur visibilité',
            'Participer à l’évolution d’un site Web exploitant les données de l’organisation',
        ],
    },
    {
        title: 'Travailler en mode projet',
        details: [
            'Analyser les objectifs et les modalités d’organisation d’un projet',
            'Planifier les activités',
            'Évaluer les indicateurs de suivi d’un projet et analyser les écarts',
        ],
    },
    {
        title: 'Mettre à disposition des utilisateurs un service informatique',
        details: [
            'Réaliser les tests d’intégration et d’acceptation d’un service',
            'Déployer un service',
            'Accompagner les utilisateurs dans la mise en place d’un service',
        ],
    },
    {
        title: 'Organiser son développement professionnel',
        details: [
            'Mettre en place son environnement d’apprentissage personnel',
            'Mettre en œuvre des outils et stratégies de veille informationnelle',
            'Gérer son identité professionnelle',
            'Développer son projet professionnel',
        ],
    },
];

// Lignes du tableau : soit un groupe (titre), soit une réalisation.
// "checks" = index (0 à 5) des compétences mobilisées.
export const realisations = [
    {
        title: "Projet BibiLyone - Développement d'un site web de bibliothèque en PHP, MySQL, HTML, CSS et JavaScript (Cahier des charges, base de données, code source GitLab).",
        date: '29/10/2025 au 28/02/2026',
        checks: [2, 3, 4],
    },
    {
        title: "Projet RespireStat - Conception d'une architecture objet et développement d'algorithmes de calcul en Java (Documentation technique, code source GitLab).",
        date: '14/03/2026 au 14/04/2026',
        checks: [3, 4],
    },
    { group: 'Réalisations en milieu professionnel en cours de première année' },
    {
        title: "Conception d'un outil automatisé via Sellenium pour récupérer les informations des produits sur Seller AMP",
        date: 'du 27/04/26 au 04/05/26',
        checks: [0, 5],
    },
    {
        title: "Développement d'un outil central de gestion des stocks réunissant plusieurs marketplace ensemble",
        date: 'du 05/05/26 au 15/05/26',
        checks: [0, 4],
    },
    {
        title: 'Outil central de gestion des stocks multi-marketplaces',
        date: '05/05/26 au 15/05/26',
        checks: [0, 4, 5],
    },
    {
        title: "Développement et maintenance de solutions applicatives : développement et débogage du pipeline Python d'analyse de rentabilité Amazon FBA (correction des incohérences de statuts, du calcul ROI, du parsing des fees API)",
        date: 'du 16/05/26 au 10/06/26',
        checks: [4],
    },
    {
        title: 'Gestion des bases de données : conception et exploitation de la base MySQL centralisant les données de 8100 produits sur 16 marketplaces Amazon',
        date: 'du 16/05/26 au 10/06/26',
        checks: [0],
    },
    {
        title: "Réalisation de tests et validation des solutions : création d'un script de test autonome pour valider les appels API (catalog et fees) sur un produit unique, avec affichage détaillé des requêtes et réponses",
        date: 'du 16/05/26 au 10/06/26',
        checks: [4],
    },
    {
        title: "Collaboration dans un projet informatique : intégration dans l'équipe pour faire évoluer un outil existant, échanges itératifs avec le responsable pour ajuster les besoins (multi-marketplaces, formats de sortie, performance)",
        date: 'du 16/05/26 au 10/06/26',
        checks: [3],
    },
    { group: 'Réalisations en milieu professionnel en cours de seconde année' },
];
