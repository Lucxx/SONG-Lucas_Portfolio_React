export const missions = ['Python', 'Amazon SP-API', 'MySQL', 'Excel automatisé', 'Traitement batch', 'API REST'];

// value = nombre animé par CountUp ; prefix / suffix = texte autour
export const stats = [
    { value: 8000, suffix: '+', label: 'produits traités' },
    { value: 16, label: 'marketplaces couverts' },
    { prefix: '×', value: 20, label: 'requêtes API réduites' },
    { value: 120000, suffix: '+', label: 'lignes générées' },
];

export const achievements = [
    {
        title: 'Fiabilisation du pipeline existant',
        text: "Correction des incohérences entre statuts catalogue et statuts fees, du calcul du ROI lorsque le coût d'achat est absent, et du parsing des réponses API qui retournait des valeurs nulles malgré un appel réussi.",
    },
    {
        title: 'Système de fallback à trois niveaux',
        text: "Mise en place d'une cascade de secours pour garantir qu'aucun produit ne reste sans estimation de frais : appel API en mode FBA, puis FBM, puis estimation locale basée sur la grille tarifaire officielle Amazon FBA Europe.",
    },
    {
        title: 'Extension à 16 marketplaces internationaux',
        text: 'Extension du pipeline pour couvrir 16 marketplaces Amazon avec conversion automatique des devises et adaptation aux particularités de chaque marketplace.',
    },
    {
        title: 'Optimisation des performances API',
        text: "Passage d'un appel par produit par marketplace à des requêtes groupées de 20 identifiants via l'endpoint searchCatalogItems, réduisant le volume de requêtes de 120 000 à environ 6 500. Parallélisation par marketplace et gestion d'un rate limiter respectant la limite Amazon de 2 requêtes par seconde.",
    },
    {
        title: 'Export automatisé multi-fichiers',
        text: "Génération d'un fichier Excel mis en forme par marketplace directement exploitable par les équipes.",
    },
    {
        title: 'Script de test et de démonstration',
        text: "Création d'un outil autonome affichant en détail un appel API réel (catalogue puis frais) pour un produit donné, utile au débogage et à la présentation du fonctionnement de l'outil.",
    },
];
