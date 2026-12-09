// Les PDF sont dans public/assets : BASE_URL garde les liens valides une fois déployé
const base = import.meta.env.BASE_URL;

export const CV = {
    src: `${base}assets/CV_Lucas_Song.pdf`,
    title: 'Mon CV',
};

export const TABLEAU_E5 = {
    src: `${base}assets/SONG Lucas-EPREUVE E5 TABLEAU DE SYNTHESE - BTS SIO 2026.pdf`,
    title: 'Tableau de synthèse E5',
};
