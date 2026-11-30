// Journal de développement affiché dans l'onglet « Journal ». Entrée la plus récente en premier.
const JOURNAL = [
  {
    date: "30/11/2026", titre: "Première version",
    points: [
      "Cadrage : site web utilisable sur téléphone, tous formats (65 % à complet), aucun plafond de budget, boutiques filtrables France / Europe / hors UE.",
      "Relevé des prix et des visuels sur les fiches de quatre boutiques : Keychron France, LDLC, Akko Europe et Computer Orbit (Irlande). Deux prix viennent seulement de résultats de recherche (Lemokey P1 Pro, Corsair) et sont marqués « à confirmer ».",
      "Catalogue de départ : 18 bases ISO (barebones et claviers montés), 19 switches, 9 sets de keycaps AZERTY, 1 accessoire.",
      "Builder en trois étapes avec calcul du nombre de switches selon le format, total estimé, et liste de vérifications (touches AZERTY, Shift droit des formats compacts, ruptures, achat hors UE, plusieurs boutiques).",
      "Sélection gardée en mémoire sur l'appareil, lien de partage et copie de la liste d'achats.",
      "Onglet « Guide AZERTY » : pourquoi les claviers des vidéos sont en QWERTY et ce qu'il faut vraiment pour taper en français.",
    ],
  },
  {
    date: "à faire", titre: "Limites connues et suites possibles",
    points: [
      "Les prix et les stocks sont une photo du 30/11/2026 (en plein Black Friday) : ils ne se mettent pas à jour tout seuls.",
      "Beaucoup d'articles AZERTY étaient en rupture chez Keychron France et LDLC au relevé.",
      "La colonne « son » des switches reprend leur réputation générale, pas des mesures. Pas encore de liens vers des tests sonores.",
      "Peu de références hors UE pour l'instant (AliExpress et Amazon ne sont proposés qu'en liens de recherche).",
      "Les formats ne sont pas tous vérifiés set par set pour les keycaps : le builder affiche un rappel au lieu de trancher.",
      "Pistes : plus de boutiques (CandyKeys, KeyGem, KBDfans), stabilisateurs et lubrifiant, vidéos de son par combinaison, mise à jour automatique des prix.",
    ],
  },
];
