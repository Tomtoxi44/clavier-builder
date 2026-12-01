// Troisième relevé (30/11/2026) : d'autres boutiques que Keychron — Amazon.fr, MonacoKeys, Wobkey —
// avec l'accent sur les boîtiers 75 % ISO et les keycaps AZERTY.

const AMZ = (id) => "https://m.media-amazon.com/images/I/" + id + "._AC_SL600_.jpg";
const amzUrl = (asin) => "https://www.amazon.fr/dp/" + asin;
const MONACO = "https://monacokeys.de/cdn/shop/";
const monacoUrl = (slug) => "https://monacokeys.de/en/products/" + slug;
const NU = { switches: false, keycaps: false };

// ---------- Barebones ISO ----------
const kit = (o) => Object.assign({ inclus: NU, legendes: null, src: "fiche", stock: null, note: "" }, o);
BASES.push(
  // Amazon.fr — Glorious (prix de la liste de résultats, stock non vérifié)
  kit({ id: "amz-gmmk3-pro-iso", nom: "Glorious GMMK 3 Pro — barebone ISO", marque: "Glorious", taille: "75", matiere: "Aluminium",
    prix: 75.54, region: "FR", boutique: "Amazon.fr", url: amzUrl("B0DFYBCF4X"), img: AMZ("71gMnu1eXKL"),
    specs: ["Hot-swap", "Molette"], note: "Prix très bas pour ce modèle au relevé : vérifie le vendeur et la variante ISO sur la fiche." }),
  kit({ id: "amz-gmmk3-iso", nom: "Glorious GMMK 3 — barebone ISO", marque: "Glorious", taille: "75", matiere: "Voir fiche",
    prix: 49.99, region: "FR", boutique: "Amazon.fr", url: amzUrl("B0DFYFDL2Z"), img: AMZ("61H1pfnfyvL"),
    specs: ["Hot-swap", "Molette"], note: "Version standard du GMMK 3." }),
  kit({ id: "amz-gmmk-pro-iso-noir", nom: "Glorious GMMK Pro — barebone ISO (noir)", marque: "Glorious", taille: "75", matiere: "Aluminium",
    prix: 68.51, region: "FR", boutique: "Amazon.fr", url: amzUrl("B087SX3YHS"), img: AMZ("71Ay3szj8tL"),
    specs: ["Hot-swap", "Molette", "Gasket", "USB"], note: "Un classique du 75 % aluminium, génération précédente." }),
  kit({ id: "amz-gmmk-pro-iso-blanc", nom: "Glorious GMMK Pro — barebone ISO (blanc)", marque: "Glorious", taille: "75", matiere: "Aluminium",
    prix: 67.99, region: "FR", boutique: "Amazon.fr", url: amzUrl("B087SQNJMW"), img: AMZ("71B-PhWRYFL"),
    specs: ["Hot-swap", "Molette", "Gasket", "USB"] }),
  kit({ id: "amz-gmmk-tkl-iso", nom: "Glorious GMMK TKL — barebone ISO", marque: "Glorious", taille: "tkl", matiere: "Voir fiche",
    prix: 23.99, region: "FR", boutique: "Amazon.fr", url: amzUrl("B07L31V1K4"), img: AMZ("61IBlj1ixJL"),
    specs: ["Hot-swap", "USB", "Petit budget"], note: "Modèle ancien et très simple, mais le barebone ISO le moins cher de la liste." }),
  kit({ id: "amz-keychron-q10-pro-iso", nom: "Keychron Q10 Pro — kit ISO (Alice 75 %)", marque: "Keychron", taille: "75", matiere: "Aluminium",
    prix: 119.99, region: "FR", boutique: "Amazon.fr", url: amzUrl("B0G3NDKQNN"), img: AMZ("71F0SnzlWlL"),
    specs: ["Hot-swap", "Ergonomique"], note: "Disposition « Alice » coudée : les sets de keycaps classiques ne couvrent pas toujours ses touches." }),
  kit({ id: "amz-keychron-q14-pro-iso", nom: "Keychron Q14 Pro — kit ISO (Alice 96 %)", marque: "Keychron", taille: "full", matiere: "Aluminium",
    prix: 89.99, region: "FR", boutique: "Amazon.fr", url: amzUrl("B0G3NDFT29"), img: AMZ("71eB9rGR22L"),
    specs: ["Hot-swap", "Pavé numérique", "Ergonomique"], note: "Disposition « Alice » coudée avec pavé numérique à gauche." }),
  // Keychron France
  kit({ id: "keychron-q1-pro-bb", nom: "Keychron Q1 Pro — barebone ISO", marque: "Keychron", taille: "75", matiere: "Aluminium",
    prix: 144.89, stock: false, region: "FR", boutique: "Keychron France",
    url: "https://keychron.fr/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard-iso-layout-collection",
    img: KEYC + "products/Keychron-Q1-Pro-QMK-VIA-wireless-custom-mechanical-keyboard-75-percent-layout-aluminum-black-frame-for-Mac-WIndows-Linux-RGB-hot-swappable-K-Pro-red-ISO-French-layout_1800x1800_e6ab77c6-fe99-4d57-985a-e5bc6b5e5792.jpg",
    specs: ["Hot-swap", "Bluetooth + USB", "QMK / VIA", "Molette", "Gasket"], note: "Existe en noir, gris argent et blanc. La photo montre la version montée AZERTY." }),
  kit({ id: "keychron-q1-bb", nom: "Keychron Q1 — barebone ISO", marque: "Keychron", taille: "75", matiere: "Aluminium",
    prix: 115.99, stock: false, region: "FR", boutique: "Keychron France",
    url: "https://keychron.fr/products/keychron-q1-qmk-custom-mechanical-keyboard-iso-layout-collection",
    img: KEYC + "products/Keychron-Q1-QMK-VIA-Custom-Mechanical-Keyboard-75-Percent-For-Mac-Windows-French-ISO-Layout-Gateron-G-Pro-Red-Switch_1800x1800_1dd5bad6-c13a-4caf-a07b-cac0b55ec2b3.jpg",
    specs: ["Hot-swap", "USB", "QMK / VIA", "Gasket"], note: "Filaire. Existe en noir, gris argent et bleu marine. La photo montre la version montée AZERTY." }),
  // MonacoKeys (Allemagne) — kits Qwertykeys Neo, Meletrix, KBDfans
  kit({ id: "monaco-neo75-cu", nom: "Qwertykeys Neo75 Cu — kit ISO/ANSI", marque: "Qwertykeys", taille: "75", matiere: "Aluminium + cuivre ou laiton",
    prix: 235, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("neo75-cu-75-aluminium-iso-ansi-keyboard-kit"),
    img: MONACO + "files/neo75-cu-75-aluminium-isoansi-keyboard-kit-in-stock-984350.jpg",
    specs: ["Hot-swap ISO", "Sans fil ou filaire au choix", "Haut de gamme"],
    note: "Circuit hot-swap ISO+ANSI au choix (filaire ou tri-mode). Série Neo très appréciée pour sa sonorité. Prix de base, options en plus." }),
  kit({ id: "monaco-neo65-core-plus", nom: "Qwertykeys Neo65 Core Plus — kit ISO/ANSI", marque: "Qwertykeys", taille: "65", matiere: "Aluminium + laiton",
    prix: 200, stock: true, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("neo65-core-plus-65-iso-ansi-mechanical-aluminium-custom-keyboard-kit"),
    img: MONACO + "files/neo65cu-draufsicht.png", specs: ["Hot-swap", "Sans fil ou filaire au choix", "Haut de gamme"],
    note: "Choisis un circuit hot-swap et vérifie qu'il est bien ISO sur la fiche. Prix de base, options en plus." }),
  kit({ id: "monaco-neo65-cu", nom: "Qwertykeys Neo65 Cu — kit ISO/ANSI", marque: "Qwertykeys", taille: "65", matiere: "Aluminium + cuivre",
    prix: 245, stock: false, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("neo65cu-iso-ansi-barebone-aluminium-keyboard-kit"),
    img: MONACO + "files/neo65-cu-65-isoansi-mechanical-aluminium-custom-keyboard-kit-7886793.jpg", specs: ["ANSI / ISO", "Haut de gamme"] }),
  kit({ id: "monaco-neo80-cu", nom: "Qwertykeys Neo80 Cu — kit TKL ISO/ANSI", marque: "Qwertykeys", taille: "tkl", matiere: "Aluminium + cuivre",
    prix: 345, stock: true, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("neo80cu-80-tkl-aluminium-custom-mechanical-keyboard-kit"),
    img: MONACO + "files/neo80cu-80-tkl-isoansi-mechanical-aluminium-custom-keyboard-kit-2287695.jpg", specs: ["ANSI / ISO", "Très haut de gamme"] }),
  kit({ id: "monaco-zoomtkl-dyna", nom: "Meletrix Zoom TKL Dyna — kit ISO/ANSI", marque: "Meletrix", taille: "tkl", matiere: "Aluminium",
    prix: 229, stock: true, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("zoomtkl-dyna-80-tkl-iso-ansi-mechanical-aluminium-custom-keyboard-kit"),
    img: MONACO + "files/zoomtkl-dyna-80-tkl-isoansi-mechanical-aluminium-custom-keyboard-kit-7478909.jpg", specs: ["ANSI / ISO", "Hot-swap", "Sans fil + USB", "Écran"] }),
  kit({ id: "monaco-athena-1800", nom: "KBDfans Athena 1800 — kit 96 % ISO", marque: "KBDfans", taille: "full", matiere: "Aluminium",
    prix: 249.90, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("kbdfans-athena-1800-96-mechanical-aluminium-keyboard-kit"),
    img: MONACO + "files/kbdfans-athena-1800-96-mechanical-aluminium-keyboard-kit-6334867.jpg", specs: ["Hot-swap ISO", "USB", "Écran", "Pavé numérique"],
    note: "Circuit ISO hot-swap filaire proposé sur la fiche." }),
);

// ---------- Claviers déjà montés (onglet « Tout faits ») ----------
const MONTE = { switches: true, keycaps: true };
BASES.push(
  { id: "wobkey-rainy75-pro-fr", nom: "Wobkey Rainy75 Pro Black — AZERTY", marque: "Wobkey", taille: "75", matiere: "Aluminium",
    prix: 169.99, devise: "USD", stock: true, region: "AUTRE", boutique: "Wobkey (officiel)",
    url: "https://www.wobkey.com/products/wobkey-rainy75-pro-black-french-azerty-iso",
    img: "https://www.wobkey.com/cdn/shop/files/12_fb0977a3-6178-4cc1-93d2-1228072c28db.png",
    specs: ["Hot-swap", "Sans fil + USB"], inclus: MONTE, legendes: "FR", src: "fiche",
    note: "Le Rainy75, très réputé pour sa sonorité, existe en vrai AZERTY sur le site officiel. Prix en dollars, expédition hors UE." },
  { id: "amz-aula-f75-fr", nom: "Epomaker Aula F75 — AZERTY", marque: "Epomaker", taille: "75", matiere: "Plastique",
    prix: 79.99, stock: null, region: "FR", boutique: "Amazon.fr", url: amzUrl("B0FRSSK31D"), img: AMZ("71zvZMRH0LL"),
    specs: ["Sans fil"], inclus: MONTE, legendes: "FR", src: "fiche", note: "" },
);

// ---------- Keycaps AZERTY ----------
const kc = (o) => Object.assign({ stock: null, src: "fiche", note: "", specs: ["AZERTY"] }, o);
KEYCAPS.push(
  // Keychron France
  kc({ id: "keychron-osa-abs-shine", nom: "Keychron ABS rétroéclairable — FR-ISO (profil OSA)", profil: "OSA", matiere: "ABS translucide", prix: 39.59, stock: true,
    region: "FR", boutique: "Keychron France", url: "https://keychron.fr/products/iso-shine-through-abs-osa-full-set-keycap-set",
    img: KEYC + "files/Keychron-ISO-keycap-DE.jpg", specs: ["AZERTY", "Set complet", "Laisse passer le RGB"], note: "Variante noire FR-ISO. La photo montre la version allemande." }),
  kc({ id: "keychron-osa-abs-noir", nom: "Keychron ABS noir — FR-ISO (profil OSA)", profil: "OSA", matiere: "ABS", prix: 44.99, stock: true,
    region: "FR", boutique: "Keychron France", url: "https://keychron.fr/products/iso-abs-osa-full-set-keycap-set-black",
    img: KEYC + "files/ISOABSOSAFullSetKeycapSet-BlackISOFR.jpg", specs: ["AZERTY", "Set complet"] }),
  kc({ id: "keychron-abs-fr", nom: "Keychron ABS — FR-ISO", profil: "OEM", matiere: "ABS", prix: 30.39, stock: false,
    region: "FR", boutique: "Keychron France", url: "https://keychron.fr/products/keychron-france-iso-profile-abs-full-set-keycap",
    img: KEYC + "files/Normal_profile_keycap_IT_33c370c5-7026-45bb-85a6-485f9922cceb.jpg", specs: ["AZERTY", "Set complet"], note: "La photo montre la version italienne." }),
  kc({ id: "keychron-developer-v1", nom: "Keychron Developer V1 — FR-ISO (profil Cherry)", profil: "Cherry", matiere: "PBT sublimé", prix: 53.09, stock: false,
    region: "FR", boutique: "Keychron France", url: "https://keychron.fr/products/iso-cherry-profile-dye-sub-pbt-full-set-keycap-set-developer",
    img: KEYC + "files/Cherry-Profile-Dye-Sub-PBT-Full-Set-Keycap-Set-Developer-DE-ISO.jpg", specs: ["AZERTY", "Set complet", "Sombre"], note: "La photo montre la version allemande." }),
  kc({ id: "keychron-hacker-mint", nom: "Keychron Hacker Mint — FR-ISO (profil Cherry)", profil: "Cherry", matiere: "PBT sublimé", prix: 53.09, stock: false,
    region: "FR", boutique: "Keychron France", url: "https://keychron.fr/products/iso-cherry-profile-dye-sub-pbt-full-set-keycap-set-hacker-mint",
    img: KEYC + "files/Cherry-Dye-Sub-PBT-Full-Set-Keycap-Set-Hacker-Mint-DE-ISO.jpg", specs: ["AZERTY", "Sombre"], note: "Sans les touches Menu, Arrêt défil et Pause. La photo montre la version allemande." }),
  // Amazon.fr (prix de la liste de résultats, stock non vérifié)
  kc({ id: "amz-omoton-noir", nom: "OMOTON PBT français — noir", profil: "Cherry", matiere: "PBT", prix: 22.09, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0GJYS2BDJ"), img: AMZ("61xd0lkKwML"), specs: ["AZERTY", "Petit budget"] }),
  kc({ id: "amz-omoton-gris", nom: "OMOTON PBT français — dégradé gris", profil: "Cherry", matiere: "PBT", prix: 22.09, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0GJYJMWQV"), img: AMZ("61JilSxMAlL"), specs: ["AZERTY", "Petit budget"] }),
  kc({ id: "amz-black-manga", nom: "Keycaps AZERTY Black Manga (143 touches)", profil: "Cherry", matiere: "Voir fiche", prix: 42.99, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0HCVX14ZY"), img: AMZ("81hLq2c0L4L"), specs: ["AZERTY", "143 touches", "Motif"], note: "143 touches : de quoi couvrir la plupart des formats." }),
  kc({ id: "amz-retro-143", nom: "Keycaps AZERTY Retro (143 touches)", profil: "Cherry", matiere: "PBT", prix: 42.99, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0HD8TJDRN"), img: AMZ("81MX1XWUX+L"), specs: ["AZERTY", "143 touches", "Style rétro"], note: "143 touches : de quoi couvrir la plupart des formats." }),
  kc({ id: "amz-plum-blossom-128", nom: "Plum Blossom françaises (128 touches)", profil: "OEM", matiere: "PBT", prix: 41.99, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0D89QP1QB"), img: AMZ("61L+in9WUrL"), specs: ["AZERTY", "128 touches", "Motif"] }),
  kc({ id: "amz-tkl-blanc", nom: "PBT TKL français — blanc", profil: "Cherry", matiere: "PBT", prix: 29.90, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0H8C6XR5J"), img: AMZ("717Oil+VQIL"), specs: ["AZERTY", "Sans pavé numérique"], note: "Set pensé pour un TKL : vérifie les touches de droite pour un 75 %." }),
  kc({ id: "amz-tryhard-66", nom: "Tryhard AZERTY noir (66 touches)", profil: "Cherry", matiere: "PBT", prix: 29.90, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0FP5LNCQ6"), img: AMZ("61wZgtOHKUL"), specs: ["AZERTY", "66 touches"], note: "Seulement 66 touches : pour un 65 %, trop court pour un 75 % ou plus." }),
  kc({ id: "amz-ymdk-side-105", nom: "YMDK AZERTY gravure latérale (105 touches)", profil: "OEM", matiere: "PBT épais", prix: 32.07, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B07JN4C7TS"), img: AMZ("61VcjPNKdjL"), specs: ["AZERTY", "Gravure sur la tranche"], note: "Le dessus des touches est vierge, les lettres sont sur le côté. Set au format complet standard." }),
  kc({ id: "amz-ymdk-matcha-xda", nom: "YMDK Matcha — ISO multilingue dont français", profil: "XDA", matiere: "PBT sublimé", prix: 33.00, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0C1716LX8"), img: AMZ("715gEIrPGgL"), specs: ["ISO DE / FR / ES", "Profil plat"], note: "Plusieurs langues ISO dans la boîte : choisis bien la variante française sur la fiche." }),
  kc({ id: "amz-ymdk-botanique", nom: "YMDK Botanique — ISO multilingue dont français", profil: "Cherry", matiere: "PBT épais sublimé", prix: 51.00, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B09D3HZ6PV"), img: AMZ("71On+7dknnL"), specs: ["ISO DE / FR / IT / ES / UK", "Vert et beige"], note: "Plusieurs langues ISO : choisis bien la variante française sur la fiche." }),
  kc({ id: "amz-glorious-aura-fr", nom: "Glorious Aura pudding — FR AZERTY (noir)", profil: "Voir fiche", matiere: "Pudding translucide", prix: 19.99, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0F14PTLNC"), img: AMZ("61eP2-ZHTKL"), specs: ["AZERTY", "Laisse passer le RGB", "Petit budget"] }),
  kc({ id: "amz-glorious-gpbt-fr", nom: "Glorious GPBT — FR AZERTY (noir)", profil: "Cherry", matiere: "PBT", prix: null, region: "FR", boutique: "Amazon.fr",
    url: amzUrl("B0F151NB97"), img: AMZ("61KB3KPPI8L"), specs: ["AZERTY"], note: "Pas de prix affiché au relevé (probablement indisponible)." }),
);

// ---------- Switches du Bread80 de la vidéo de référence (reel « october favorites » d'anhecdotes) ----------
SWITCHES.push({
  id: "hmx-blush-charm", nom: "HMX x 80Retros Blush Charm", type: "Linéaire", son: "Doux et grave (ceux du Bread80 de la vidéo)",
  lot: 35, prix: 15.18, stock: null, region: "AUTRE", boutique: "UniKeys (hors UE)",
  url: "https://unikeyboards.com/products/hmx-blush-charm-linear-switch-factory-lubed-10pcs",
  img: "https://unikeyboards.com/cdn/shop/files/Weixin_Image_20260817122838.png",
  specs: ["Pré-lubrifié", "Très léger (≈ 42 g)"], src: "fiche",
  note: "Les switches montés sur le Bread80 dont tu aimes le son. Boîte de 35, prix affiché en euros par la boutique. Pas trouvés en Europe au relevé ; MonacoKeys vend d'autres HMX.",
});

// Clavier monté le plus proche de la référence Bread80 (aluminium, mousses, hot-swap), à passer en AZERTY par les keycaps.
BASES.push({
  id: "monaco-neo75-prebuilt-de", nom: "Qwertykeys Neo75 Prebuilt — monté ISO DE", marque: "Qwertykeys", taille: "75", matiere: "Aluminium",
  prix: 199, stock: true, region: "EU", boutique: "MonacoKeys (Allemagne)", url: monacoUrl("neo75-prebuilt-75-mechanical-aluminium-keyboard-kit"),
  img: MONACO + "files/neo75-iso-de-anodized-slate-blue-top.jpg", specs: ["Hot-swap", "Sans fil + USB", "Gasket", "Mousses"],
  inclus: MONTE, legendes: "DE", src: "fiche",
  note: "Tout aluminium, switches linéaires London Fog V2 déjà montés. Noir, gris taupe, bleu ardoise ou blanc. Touches allemandes : ajoute un set AZERTY.",
});

// Le plus proche du Bread80 trouvé en vrai AZERTY (relevé du 01/12/2026).
BASES.push({
  id: "ozo-evo80-fr", nom: "Evoworks Evo80 — AZERTY (précommande)", marque: "Evoworks", taille: "tkl", matiere: "Aluminium",
  prix: 201.95, stock: null, region: "AUTRE", boutique: "OZO Keyboards (Royaume-Uni)",
  url: "https://www.ozokeyboards.com/products/evoworks-evo80-80-tkl-mechanical-keyboard-uk-de-iso",
  img: "https://www.ozokeyboards.com/cdn/shop/files/evo80-iso-uk-sandgold-1.webp",
  specs: ["Hot-swap", "Sans fil + USB", "Plaque PP", "Batterie 8000 mAh"], inclus: MONTE, legendes: "FR", src: "fiche",
  note: "TKL tout aluminium au look beige et marron très proche du Bread80, switches linéaires Oat lubrifiés annoncés « thocky ». Cinq coloris (Sandgold, Cream, Nimbus, Tyrian, Ink). Précommande, expédition annoncée mi/fin février 2027. Livré avec les touches françaises à poser à la place des allemandes. Prix annoncé taxes et douane incluses. La photo montre la version UK.",
});
