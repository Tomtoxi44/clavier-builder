// Journal de développement affiché dans l'onglet « Journal ». Entrée la plus récente en premier.
const JOURNAL = [
  {
    date: "30/11/2026", titre: "Troisième passe : d'autres boutiques, plus de 75 % et de keycaps",
    points: [
      "Nouvelles sources : Amazon.fr, MonacoKeys (Allemagne) et le site officiel Wobkey, pour ne plus dépendre de Keychron France.",
      "Barebones ISO : 15 de plus (35 au total, dont 18 en 75 %) — Glorious GMMK Pro / GMMK 3 sur Amazon.fr, Qwertykeys Neo75 Cu, Neo65, Neo80, Zoom TKL Dyna, Athena 1800 chez MonacoKeys, Keychron Q1 et Q1 Pro.",
      "Keycaps AZERTY : 17 sets de plus (27 au total), surtout des sets PBT à petit prix sur Amazon.fr.",
      "Le format 75 % est présélectionné à l'ouverture (modifiable dans les filtres).",
      "Onglet « Tout faits » : ajout du Wobkey Rainy75 Pro en vrai AZERTY.",
      "Les prix Amazon viennent de la liste de résultats : stock et vendeur non vérifiés.",
      "Ajout des switches HMX Blush Charm, ceux du Bread80 de la vidéo de référence (le Bread80 lui-même est épuisé et sans version ISO annoncée).",
    ],
  },
  {
    date: "30/11/2026", titre: "Deuxième passe : 100 % à monter soi-même",
    points: [
      "Les claviers déjà montés sont sortis du builder : ils ont leur onglet « Tout faits », pour comparer seulement.",
      "Barebones ISO : 8 kits de plus (20 au total). Vérification variante par variante chez Akko : seuls le 5075 et le MonsGeek M1 V5 existent en ISO, les autres kits Akko/MonsGeek sont ANSI et n'ont pas été ajoutés.",
      "Switches : 29 références de plus (48 au total), avec davantage de tactiles, de silencieux et de clicky.",
      "Nouvelle étape 4 « Montage et finitions » : stabilisateurs, outils, câbles.",
      "Keycaps : ajout d'un kit d'extension français ePBT (KBDfans) et d'une explication des « kits internationaux » dans le guide.",
      "Switches vendus à la pièce : le prix est plafonné au plus gros lot affiché par la boutique.",
    ],
  },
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
      "Lubrifiant et mousses pas encore référencés. CandyKeys redirige désormais vers InputGear, mykeyboard.eu était injoignable.",
      "Pistes : plus de boutiques (InputGear, KeyGem, Qwertykeys), plus de kits français de keycaps, vidéos de son par combinaison, mise à jour automatique des prix.",
    ],
  },
];
