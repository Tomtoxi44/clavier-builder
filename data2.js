// Deuxième relevé (30/11/2026) : plus de barebones ISO, de switches, et les pièces de montage.
// Chargé après data.js : complète les mêmes listes.

const CO_NOM = "Computer Orbit (Irlande)";
const coImg = (p) => (p ? CORB + p.replace(/_23[67]x\d+\./, "_600x600.") : "");
const coUrl = (slug) => "https://eu.computerorbit.com/products/" + slug;

// ---------- Barebones ISO supplémentaires ----------
BASES.find((b) => b.id === "akko-5075-diy").stock = false; // les deux variantes ISO étaient en rupture
BASES.push(
  { id: "monsgeek-m1-v5-diy-iso", nom: "MonsGeek M1 V5 VIA — kit DIY ISO", marque: "MonsGeek", taille: "75", matiere: "Aluminium",
    prix: 154.69, stock: true, region: "EU", boutique: "Akko Europe", url: "https://akkogear.eu/products/monsgeek-m1-v5-via-diy-kit",
    img: AKKO + "files/MonsGeek-M1-V5-DIY-Kit-US-Black.png", specs: ["Hot-swap", "VIA", "Molette", "Gasket"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche",
    note: "Variante ISO en stock à l'entrepôt allemand (noir ou blanc). La photo montre la version US." },
  { id: "zoom75-se", nom: "Meletrix Zoom75 LCD SE — kit", marque: "Meletrix", taille: "75", matiere: "Aluminium",
    prix: 285.95, stock: true, region: "EU", boutique: CO_NOM, url: coUrl("meletrix-zoom75-lcd-se-aluminium-75-keyboard-barebones-kit"),
    img: coImg("files/Zoom75_Screen_SEWhite_PVDBlack_236x236.jpg"), specs: ["ANSI / ISO", "Écran", "Haut de gamme"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche", note: "285,95 à 298,95 € selon la finition. Vérifie l'option ISO à la commande." },
  { id: "zoom98-ee", nom: "Meletrix Zoom98 EE — kit", marque: "Meletrix", taille: "full", matiere: "Aluminium",
    prix: 280.95, stock: false, region: "EU", boutique: CO_NOM, url: coUrl("meletrix-zoom98-ee-aluminium-full-size-keyboard-barebones-kit"),
    img: coImg("files/Black_1_236x236.png"), specs: ["ANSI / ISO", "Pavé numérique", "Haut de gamme"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche", note: "Vérifie l'option ISO à la commande." },
  { id: "keychron-q4-iso", nom: "Keychron Q4 — barebone ISO (60 %)", marque: "Keychron", taille: "65", matiere: "Aluminium",
    prix: 98.95, stock: false, region: "EU", boutique: CO_NOM, url: coUrl("keychron-q4-qmk-navy-blue-aluminium-rgb-iso-barebones"),
    img: coImg("products/Keychron-Q4-60-Percent-Layout-QMK-Mechanical-Keyboard-barebone-blue-ISO_1800x1800_1800x1800_54786d47-c16f-4b35-8424-a5c53697eee6_236x236.webp"),
    specs: ["Hot-swap", "QMK / VIA", "USB", "Sans flèches"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche", note: "Format 60 % : pas de touches fléchées dédiées. Bleu marine." },
  { id: "keychron-q1-v2-iso", nom: "Keychron Q1 V2 — barebone ISO", marque: "Keychron", taille: "75", matiere: "Aluminium",
    prix: 123.95, stock: false, region: "EU", boutique: CO_NOM, url: coUrl("keychron-q1-v2-qmk-navy-blue-aluminium-rgb-iso-barebones"),
    img: "", specs: ["Hot-swap", "QMK / VIA", "USB"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche", note: "Version filaire de la génération précédente, bleu marine." },
  { id: "gmmk2-65-iso", nom: "Glorious GMMK 2 65 % — barebone ISO", marque: "Glorious", taille: "65", matiere: "Aluminium",
    prix: 98.95, stock: false, region: "EU", boutique: CO_NOM, url: coUrl("glorious-gmmk-2-65-iso-keyboard-barebone-black"),
    img: coImg("products/NewProject_95_796adfcd-608a-4b21-88a8-0b10fac20c70_236x236.png"), specs: ["Hot-swap", "USB", "RGB"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche", note: "" },
  { id: "keychron-q8-iso", nom: "Keychron Q8 — barebone ISO (Alice)", marque: "Keychron", taille: "65", matiere: "Aluminium",
    prix: 135.95, stock: true, region: "EU", boutique: CO_NOM, url: coUrl("keychron-q8-carbon-black-alice-rgb-iso-barebones"),
    img: coImg("products/Q8-F1-Keychron-Q8-QMK-VIA-custom-mechanical-keyboard-Alice-layout-full-aluminum-frame-for-Mac-Windows-Linux-ISO-layout-barebone-black_1800x1800_d798c50c-3608-4052-9551-7994353db1e5_18_236x236.webp"),
    specs: ["Hot-swap", "QMK / VIA", "USB", "Ergonomique"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche",
    note: "Disposition « Alice » : clavier coudé en deux moitiés, avec deux barres d'espace. Les sets de keycaps classiques ne couvrent pas toujours ces touches." },
  { id: "keychron-q10-iso", nom: "Keychron Q10 — barebone ISO (Alice 75 %)", marque: "Keychron", taille: "75", matiere: "Aluminium",
    prix: 160.95, stock: false, region: "EU", boutique: CO_NOM, url: coUrl("keychron-q10-knob-carbon-black-alice-layout-rgb-iso-barebones"),
    img: coImg("files/Keychron-Q10-QMK-VIA-custom-mechanical-keyboard-ISO-knob-75-percent-Alice-layout-for-Mac-Windows-Linux-aluminum-barebone-frame-black-Q10-F1_1800x1_db301172-688d-400c-aebc-5675151f929a_236x236.webp"),
    specs: ["Hot-swap", "QMK / VIA", "USB", "Molette", "Ergonomique"],
    inclus: { switches: false, keycaps: false }, legendes: null, src: "fiche",
    note: "Disposition « Alice » coudée avec rangée de fonctions. Même remarque que le Q8 pour les keycaps." },
);

// ---------- Switches supplémentaires (Computer Orbit) ----------
// Vendus à la pièce (0,95 €) avec des lots dégressifs : « plafond » = prix du plus gros lot affiché.
const sw = (slug, nom, type, son, plafond, stock, img, extra) => Object.assign({
  id: "co-" + slug, nom, type, son, lot: 1, prix: 0.95, plafond, stock, region: "EU", boutique: CO_NOM,
  url: coUrl(slug), img: coImg(img), specs: [], src: "fiche",
  note: `0,95 € pièce, lots dégressifs jusqu'à ${String(plafond.toFixed(2)).replace(".", ",")} €.`,
}, extra || {});
// Les cinq déjà présents reçoivent aussi leur plafond.
for (const [id, p] of [["ktt-strawberry", 52.95], ["ktt-kang-white", 34.95], ["gateron-smoothie", 37.95], ["gateron-baby-raccoon", 75.95], ["gateron-north-pole-3", 70.95]]) {
  SWITCHES.find((s) => s.id === id).plafond = p;
}
SWITCHES.push(
  // Linéaires
  sw("ktt-rose-linear-switches", "KTT Rose", "Linéaire", "Clair, léger", 34.95, true, "files/ktt-peach-linear-switches-717664_236x236.png"),
  sw("ktt-mint-linear-switches", "KTT Mint", "Linéaire", "Clair", 34.95, true, "files/ktt-mint-linear-switches-280539_236x236.webp"),
  sw("ktt-peach-linear-switches", "KTT Peach", "Linéaire", "Clair, léger", 34.95, true, ""),
  sw("ktt-grapefruit-linear-switches", "KTT Grapefruit", "Linéaire", "Clair", 34.95, true, ""),
  sw("gateron-ks-9-black-switch", "Gateron Black KS-9", "Linéaire", "Classique, un peu ferme", 27.95, true, "products/1_540x_887967a1-778e-46e5-86b8-c4e445fe08c9_236x236.webp", { specs: ["Petit budget"] }),
  sw("gateron-milky-yellow-top-black-bottom-ks-3x47-switch", "Gateron Milky Yellow (fond noir) KS-3X47", "Linéaire", "Plein", 29.95, true, "", { specs: ["Petit budget"] }),
  sw("gateron-lunar-probe-linear-pre-lubed-switch", "Gateron Lunar Probe", "Linéaire", "Doux", 54.95, true, "files/5afce1d776_236x236.png", { specs: ["Pré-lubrifié"] }),
  sw("gateron-north-pole-2-0-yellow-linear-pre-lubed-switch", "Gateron North Pole 2.0 Yellow", "Linéaire", "Net, précis", 70.95, true, "products/NewProject_1_f6e2042c-d9d1-4765-bc17-3a90a1fd3743_236x236.png", { specs: ["Pré-lubrifié", "Transparent (RGB)"] }),
  sw("gateron-cj-china-joy-switch", "Gateron CJ Dark Blue", "Linéaire", "Grave, lisse", 79.95, true, "products/NewProject-2022-09-02T160650.222_236x236.png"),
  sw("gateron-box-ink-pink-v2-switch", "Gateron Box Ink Pink V2", "Linéaire", "Lisse, léger", 103.95, true, "products/1_d6c172c9-3622-45a4-a249-e0be0da5680a_236x236.webp", { specs: ["Pré-lubrifié", "Haut de gamme"] }),
  sw("gateron-ink-black-v2-switch", "Gateron Ink Black V2", "Linéaire", "Grave, très lisse", 97.95, false, "products/1_540x_fbce7c5d-1c39-4235-aa4b-f8d670749168_236x236.webp", { specs: ["Haut de gamme"] }),
  sw("gateron-box-ink-black-v2-switch", "Gateron Box Ink Black V2", "Linéaire", "Grave, très lisse", 102.95, false, "products/1_540x_34b4ff55-6187-46fb-bf0e-af4c6c4f52bd_236x236.webp", { specs: ["Pré-lubrifié", "Haut de gamme"] }),
  sw("c-equalz-tangerine-light-green-62g-linear-switch", "C³Equalz Tangerine 62 g", "Linéaire", "Très lisse", 88.95, true, "", { specs: ["Haut de gamme"] }),
  sw("c-equalz-tangerine-dark-green-67g-linear-switch", "C³Equalz Tangerine 67 g", "Linéaire", "Très lisse, plus ferme", 88.95, true, "", { specs: ["Haut de gamme"] }),
  sw("c-equalz-banana-split-linear-switch", "C³Equalz Banana Split", "Linéaire", "Lisse", 82.95, true, "", { specs: ["Haut de gamme"] }),
  sw("prevail-epsilon-linear-switches", "JWK Epsilon", "Linéaire", "Lisse", 95.95, true, "", { specs: ["Haut de gamme"] }),
  // Tactiles
  sw("feker-holy-panda-tactile-switch", "Feker Holy Panda", "Tactile", "Bosse forte", 47.95, true, "files/4_1080x1080_95cb8d75-c944-4acd-9edc-7a754e2b9dcc_236x236.png"),
  sw("gateron-beer-tactile-pre-lubed-switch", "Gateron Beer", "Tactile", "Bosse nette", 79.95, true, "files/c4cec3c15f_236x236.jpg", { specs: ["Pré-lubrifié"] }),
  sw("jwk-nylon-t1-tactile-switches", "JWK Nylon T1", "Tactile", "Bosse forte, son plein", 34.95, true, "files/jwk-black-t1-tactile-switches-173172_236x236.webp"),
  sw("gateron-ef-grayish-tactile-pre-lubed-switch", "Gateron EF Grayish", "Tactile", "Bosse douce", 37.95, true, "files/161aff27f1_236x236.jpg", { specs: ["Pré-lubrifié"] }),
  sw("gateron-bbk-baby-kangaroo-tactile-pre-lubed-switch", "Gateron Baby Kangaroo", "Tactile", "Bosse en début de course", 75.95, false, "products/gateron-baby-kangaroo-tactile-switches-618322_236x236.webp", { specs: ["Pré-lubrifié"] }),
  sw("gateron-g-pro-brown-3-0-ks-9-pre-lubed-switch", "Gateron G Pro Brown 3.0", "Tactile", "Bosse légère", 27.95, false, "files/2_f65dc96f-3cd0-4c23-a18f-3ba112da00ec_236x236.webp", { specs: ["Pré-lubrifié", "Petit budget"] }),
  // Clicky
  sw("gateron-melodic-clicky-pre-lubed-switch", "Gateron Melodic", "Clicky", "Clic sonore", 82.95, true, "files/e0a0b55e42_236x236.jpg", { specs: ["Pré-lubrifié", "Bruyant"] }),
  sw("kailh-box-navy-clicky-switch", "Kailh Box Navy", "Clicky", "Clic lourd et fort", 54.95, false, "", { specs: ["Bruyant"] }),
  // Silencieux
  sw("gateron-ink-silent-black-v2-switch", "Gateron Ink Silent Black V2", "Silencieux", "Très discret", 109.95, false, "products/1_540x_fbce7c5d-1c39-4235-aa4b-f8d670749168_236x236.jpg",
    { prix: 1.95, specs: ["Linéaire amorti", "Haut de gamme"], note: "1,95 € pièce, lots dégressifs jusqu'à 109,95 €." }),
);
// Vendus en boîtes (prix de la boîte de 35, comme le tarif à l'unité affiché le confirme).
const boite = (slug, nom, type, son, prix, img, specs) => ({
  id: "co-" + slug, nom, type, son, lot: 35, prix, stock: true, region: "EU", boutique: CO_NOM,
  url: coUrl(slug), img: coImg(img), specs, src: "fiche", note: "Boîte de 35. Des boîtes plus grandes existent et reviennent moins cher à l'unité.",
});
SWITCHES.push(
  boite("wuque-studio-ws-heavy-tactile-switch", "Wuque Studio WS Heavy Tactile", "Tactile", "Bosse forte", 12.95, "files/wuque-ws-heavy-tactile-switches-536726_503125a8-e1e9-4827-b65e-2858f265f2b1_236x236.webp", []),
  boite("wuque-studio-ws-silent-linear-switch", "Wuque Studio WS Silent Linear", "Silencieux", "Très discret", 15.95, "files/wuque-studio-silent-linear_vejws2_492a9a65-1d6f-4f2b-9acf-4a47922ae56b_237x233.png", ["Linéaire amorti"]),
  boite("wuque-studio-ws-silent-tactile-switch", "Wuque Studio WS Silent Tactile", "Silencieux", "Très discret", 18.95, "files/wuque-ws-silent-tactile-switches-859800_47fb3c3a-eb1c-4a6c-b5bb-4ebc3842039e_236x236.webp", ["Tactile amorti"]),
  { id: "co-glorious-panda-switches-36pc", nom: "Glorious Panda (36)", type: "Tactile", son: "Bosse forte", lot: 36, prix: 12.95, stock: true, region: "EU", boutique: CO_NOM,
    url: coUrl("glorious-panda-switches-36pc"), img: coImg("products/GAKC_157_01_750x750_18cb0560-c8f2-400b-a35f-3eae644e3c23_236x236.jpg"), specs: [], src: "fiche",
    note: "Boîte de 36. Version déjà lubrifiée vendue à part, nettement plus chère." },
);

// ---------- Keycaps : kit d'extension français ----------
KEYCAPS.push({
  id: "epbt-dreamscape-fr", nom: "ePBT Dreamscape — kit French ISO (extension)", profil: "Cherry", matiere: "PBT sublimé",
  prix: 9.60, devise: "USD", stock: true, region: "AUTRE", boutique: "KBDfans (Chine)",
  url: "https://kbdfans.com/products/epbt-international-kit-collection",
  img: "https://kbdfans.com/cdn/shop/files/DP4598_1200x1200.webp", specs: ["AZERTY", "Extension seule"], src: "fiche", extension: true,
  note: "Ce n'est pas un set complet : seulement les touches françaises, à ajouter au set de base ePBT Dreamscape (vendu à part). La photo est celle de la collection.",
});

// ---------- Pièces de montage et accessoires ----------
const acc = (cat, slug, nom, prix, stock, img, note) => ({
  id: "co-" + slug, cat, nom, prix, stock, region: "EU", boutique: CO_NOM, url: coUrl(slug), img: coImg(img), specs: [], src: "fiche", note: note || "",
});
ACCESSOIRES[0].cat = "Outils";
ACCESSOIRES.push(
  acc("Stabilisateurs", "everglide-panda-v3-plate-mounted-transparent-black-stabilizers", "Everglide V3 — à clipser sur plaque (noir fumé)", 7.95, true, "products/DUROCK-Smokey-Plate-Mount-Stabilizer-with-Gold-plated-Wires-compatible-with-Cherry-MX-Plate-Stabilizers_jpg_Q90_jpg_236x236.webp"),
  acc("Stabilisateurs", "everglide-panda-v3-plate-mount-clear-stabilizers", "Everglide V3 — à clipser sur plaque (transparent)", 7.95, true, "products/Hcad965d6f33a4acdb03749781603eb8eU_236x236.jpg"),
  acc("Stabilisateurs", "everglide-v3-plate-mount-white-gold-stabilizers", "Everglide V3 — à clipser sur plaque (blanc & or)", 7.95, true, "products/DUROCK-Black-Plate-Mount-Stabilizer-7u-6-25u-2u-Stainless-Steel-Wire-Plate-Mounted-Stabs-V2_jpg_Q90_jpg_1_236x236.png"),
  acc("Stabilisateurs", "gateron-plate-mount-v2-stabilizers", "Gateron V2 — à clipser sur plaque", 8.95, true, "products/Ha0273794ee3b4192b8992b7ee3c7d766Q_236x236.webp", "8,95 à 12,95 € selon le lot."),
  acc("Stabilisateurs", "feker-plate-mount-stabilizers", "Feker — à clipser sur plaque", 11.95, true, "files/NewProject_16_239d5702-cac5-431e-94dc-2906cb4bfa11_236x236.png"),
  acc("Stabilisateurs", "durock-v2-screw-in-transparent-clear-stabilizers-1", "Durock V2 — à visser sur le circuit (transparent)", 12.95, true, "products/NewProject_97_fa39e90b-2045-48ad-ae2a-b5848ba2ce88_236x236.png"),
  acc("Stabilisateurs", "wuque-studio-ws-stabs-v3-1-black-glitter-1-6mm-screw-in-stabilisers", "Wuque Studio WS Stabs V3.1 — à visser (circuit 1,6 mm)", 6.95, true, "files/DSC08954_236x236.jpg", "6,95 à 12,95 € selon le lot."),
  acc("Stabilisateurs", "gateron-ink-screw-in-stabilizers", "Gateron Ink — à visser sur le circuit", 18.95, false, "products/H0ea289d3f8ee43e68834f0283b059114T.jpg_960x960_1_236x236.png"),
  acc("Outils", "kelowna-2-in-1-aluminium-switch-opener", "Ouvre-switch aluminium 2 en 1", 3.95, true, "files/Ha5c12c51009e4a6797f4a27e1d569ac9w_237x232.jpg", "Pour ouvrir les switches si tu veux les lubrifier toi-même."),
  acc("Outils", "glorious-mechanical-switch-opener", "Ouvre-switch Glorious", 6.95, true, "products/KB1FGR_280418_750x750_27f28db7-6e9d-4cbc-a767-4a2b7b56c9ed_14_236x236.png"),
  acc("Outils", "wuque-studio-1u-keycap-puller", "Extracteur de touches Wuque Studio", 2.95, true, "files/6_c139438c-c0d6-42fa-987d-b62dc8cf30e3_236x236.webp", "Souvent fourni avec les kits : vérifie avant d'en acheter un."),
  acc("Outils", "plastic-keyboard-keycap-puller", "Extracteur de touches plastique", 6.95, true, "products/H9c4f8331c8c24fe3849f7243f5652239w_236x236.webp"),
  acc("Outils", "wuque-studio-titanium-switch-puller-prism", "Extracteur de switches titane Wuque Studio", 18.95, true, "files/1_be67c022-4964-44d1-bfff-e751d6c4f3f4_236x236.webp"),
  acc("Outils", "blue-switch-lube-brush", "Pinceau à lubrifier", 2.95, true, "products/NewProject_9_07f1b986-aabe-46ac-a1f6-e299a55dcaa8_236x236.png", "Le lubrifiant lui-même n'a pas été trouvé dans ce relevé."),
  acc("Câbles", "cooler-master-usb-c-coiled-aviator-cable-pastel-cyan", "Câble spiralé Cooler Master USB-C (cyan pastel)", 18.95, true, "files/24dbef3cd6ff250422b97a7400ac64c5_236x236.webp"),
  acc("Câbles", "premicord-horizon-coiled-keyboard-cable", "Câble spiralé Ducky Premicord Horizon", 43.95, true, "products/gata-1384_gata_1384_01_800x800_3ee13a94-9dac-43c3-baa7-db00f96e676d_236x236.jpg"),
  acc("Câbles", "akko-coiled-cable-usb-a-to-c", "Câble spiralé Akko USB-A vers C", 11.95, false, "products/Coiled-Cable-L_236x236.jpg", "11,95 à 15,95 € selon la couleur."),
);
