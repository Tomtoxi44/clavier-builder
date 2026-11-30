"use strict";
// Taux indicatif pour les rares prix affichés en dollars.
const USD_EUR = 0.92;
const REGIONS = { FR: "France", EU: "Europe", AUTRE: "Hors UE" };
const ORDRE_REGION = { FR: 0, EU: 1, AUTRE: 2 };
const TYPES = ["Linéaire", "Tactile", "Silencieux", "Clicky"];
const CLE = "clavier-builder-v2";
// Le builder ne propose que des barebones ; les claviers déjà montés vont dans leur propre onglet.
const KITS = BASES.filter((b) => !b.inclus.switches);
const PRETS = BASES.filter((b) => b.inclus.switches);
const CATS = [...new Set(ACCESSOIRES.map((a) => a.cat))];

const etat = {
  base: null, sw: null, kc: null, acc: [],
  tailles: ["75"], regions: ["FR", "EU", "AUTRE"], stock: false, tri: "region", type: "", cat: "",
};

const $ = (s) => document.querySelector(s);
const parId = (liste, id) => liste.find((x) => x.id === id) || null;
const eur = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const enEuros = (it) => (it.prix == null ? null : it.devise === "USD" ? it.prix * USD_EUR : it.prix);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- sauvegarde / partage ----------
function charger() {
  let src = null;
  if (location.hash.length > 1) {
    const p = new URLSearchParams(location.hash.slice(1));
    src = { base: p.get("b"), sw: p.get("s"), kc: p.get("k"), acc: (p.get("a") || "").split(",").filter(Boolean) };
  } else {
    try { src = JSON.parse(localStorage.getItem(CLE)); } catch (e) { src = null; }
  }
  if (!src) return;
  etat.base = parId(KITS, src.base) ? src.base : null;
  etat.sw = parId(SWITCHES, src.sw) ? src.sw : null;
  etat.kc = parId(KEYCAPS, src.kc) ? src.kc : null;
  etat.acc = (src.acc || []).filter((id) => parId(ACCESSOIRES, id));
  for (const k of ["tailles", "regions", "stock", "tri", "type", "cat"]) if (src[k] !== undefined) etat[k] = src[k];
}
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* stockage indisponible */ }
}
function lienPartage() {
  const p = new URLSearchParams();
  if (etat.base) p.set("b", etat.base);
  if (etat.sw) p.set("s", etat.sw);
  if (etat.kc) p.set("k", etat.kc);
  if (etat.acc.length) p.set("a", etat.acc.join(","));
  return location.origin + location.pathname + "#" + p.toString();
}

// ---------- calculs ----------
const baseChoisie = () => parId(KITS, etat.base);
function besoinSwitches() {
  const b = baseChoisie();
  return TAILLES[b ? b.taille : "75"].switches;
}
function coutSwitches(sw) {
  const n = besoinSwitches();
  const lots = Math.ceil(n / sw.lot);
  let total = lots * sw.prix, plafonne = false;
  // Vendu à la pièce avec lots dégressifs : le plus gros lot plafonne la dépense.
  if (sw.plafond && total > sw.plafond) { total = sw.plafond; plafonne = true; }
  return { n, lots, total, recus: lots * sw.lot, plafonne };
}
function lignes() {
  const out = [];
  const b = baseChoisie(), sw = parId(SWITCHES, etat.sw), kc = parId(KEYCAPS, etat.kc);
  if (b) out.push({ titre: b.nom, detail: b.boutique, montant: enEuros(b), url: b.url, approx: b.devise === "USD" });
  if (sw) {
    const c = coutSwitches(sw);
    const d = c.plafonne ? `plus gros lot affiché (vérifie qu'il couvre ${c.n} switches)` : sw.lot === 1 ? `${c.n} switches à l'unité` : `${c.lots} lot${c.lots > 1 ? "s" : ""} de ${sw.lot} (${c.recus} pour ${c.n} nécessaires)`;
    out.push({ titre: sw.nom, detail: `${sw.boutique} · ${d}`, montant: c.total, url: sw.url });
  }
  if (kc) out.push({ titre: kc.nom, detail: kc.boutique, montant: enEuros(kc), url: kc.url });
  for (const id of etat.acc) {
    const a = parId(ACCESSOIRES, id);
    out.push({ titre: a.nom, detail: a.boutique, montant: enEuros(a), url: a.url });
  }
  return out;
}
function verifications() {
  const v = [];
  const b = baseChoisie(), sw = parId(SWITCHES, etat.sw), kc = parId(KEYCAPS, etat.kc);
  if (!b) { v.push(["todo", "Choisis une base (étape 1)."]); }
  else {
    v.push(["ok", `Base au format ISO, ${TAILLES[b.taille].nom} : compatible AZERTY.`]);
    if (b.specs.includes("ANSI / ISO")) v.push(["warn", "Kit annoncé ANSI/ISO : sélectionne bien le circuit et la plaque ISO (en hot-swap) à la commande."]);
  }
  if (sw) v.push(["ok", `Switches : ${besoinSwitches()} nécessaires${b ? "" : " (calcul pour un 75 %, choisis une base pour affiner)"}.`]);
  else if (b && b.inclus.switches) v.push(["ok", "Switches fournis avec la base. Tu peux en choisir d'autres pour changer le toucher."]);
  else v.push(["todo", "Choisis des switches (étape 2)."]);

  if (kc) {
    v.push(["ok", "Keycaps gravées en AZERTY."]);
    if (kc.extension) v.push(["warn", "Ce kit ne contient que les touches françaises : il faut aussi le set de base de la même série."]);
    if (b && (b.taille === "65" || b.taille === "75")) v.push(["warn", "Format compact : vérifie que le set contient le Shift droit court (1,75u) et les touches de la colonne de droite."]);
    if (b && b.taille === "full" && /75 %|Q1 \/ K2/.test(kc.specs.join(" ") + kc.note)) v.push(["warn", "Ce set est prévu pour un format compact : il manquera le pavé numérique."]);
  } else if (b && b.legendes === "FR") v.push(["ok", "Keycaps AZERTY fournies avec la base."]);
  else if (b && b.inclus.keycaps) v.push(["warn", `Les touches fournies ne sont pas (ou pas forcément) en AZERTY${b.legendes && b.legendes !== "?" ? " (" + b.legendes + ")" : ""} : ajoute un set à l'étape 3.`]);
  else v.push(["todo", "Choisis des keycaps AZERTY (étape 3)."]);

  if (b && !etat.acc.some((id) => parId(ACCESSOIRES, id).cat === "Stabilisateurs")) v.push(["todo", "Stabilisateurs : la plupart des kits les fournissent. Vérifie sur la fiche, sinon ajoute-en à l'étape 4 (à clipser ou à visser selon le kit)."]);
  const choisis = [b, sw, kc, ...etat.acc.map((id) => parId(ACCESSOIRES, id))].filter(Boolean);
  const rupt = choisis.filter((x) => x.stock === false).map((x) => x.nom);
  if (rupt.length) v.push(["warn", `En rupture au relevé du ${RELEVE} : ${rupt.join(", ")}.`]);
  if (choisis.some((x) => x.prix == null)) v.push(["warn", "Un article n'a pas de prix affiché : le total est incomplet."]);
  if (choisis.some((x) => x.src === "recherche")) v.push(["warn", "Un prix vient d'un résultat de recherche et reste à confirmer sur la fiche."]);
  if (choisis.some((x) => x.region === "AUTRE")) v.push(["warn", "Achat hors UE : prévois TVA à l'import et délais. Prix en dollars converti à titre indicatif."]);
  const boutiques = new Set(choisis.map((x) => x.boutique));
  if (boutiques.size > 1) v.push(["warn", `${boutiques.size} boutiques différentes : compte des frais de port pour chacune.`]);
  return v;
}

// ---------- rendu ----------
function filtrer(liste, genre) {
  let l = liste.filter((x) => etat.regions.includes(x.region));
  if (etat.stock) l = l.filter((x) => x.stock !== false);
  if ((genre === "base" || genre === "pret") && etat.tailles.length) l = l.filter((x) => etat.tailles.includes(x.taille));
  if (genre === "sw" && etat.type) l = l.filter((x) => x.type === etat.type);
  if (genre === "acc" && etat.cat) l = l.filter((x) => x.cat === etat.cat);
  const prix = (x) => {
    if (genre === "sw") return coutSwitches(x).total;
    const p = enEuros(x);
    return p == null ? Infinity : p;
  };
  const cmpPrix = (a, c) => prix(a) - prix(c);
  if (etat.tri === "prix") l.sort(cmpPrix);
  else if (etat.tri === "prixd") l.sort((a, c) => (prix(c) === Infinity ? -1 : prix(c)) - (prix(a) === Infinity ? -1 : prix(a)));
  else l.sort((a, c) => ORDRE_REGION[a.region] - ORDRE_REGION[c.region] || (a.stock === false) - (c.stock === false) || cmpPrix(a, c));
  return l;
}

function carte(it, genre) {
  const choisi = genre === "pret" ? false : genre === "acc" ? etat.acc.includes(it.id) : etat[genre] === it.id;
  const stock = it.stock === true ? '<span class="badge in">En stock</span>' : it.stock === false ? '<span class="badge out">Rupture</span>' : "";
  const img = it.img
    ? `<img loading="lazy" src="${esc(it.img)}" alt="${esc(it.nom)}" onerror="this.parentNode.classList.add('none');this.replaceWith(document.createTextNode('Visuel indisponible, voir la fiche'))">`
    : "Pas de visuel relevé, voir la fiche";
  let prix, tags = [];
  if (genre === "sw") {
    const c = coutSwitches(it);
    prix = `${c.plafonne ? "≤ " : ""}${eur(c.total)} <small>pour ${c.n} switches</small>`;
    tags.push(`<span class="tag key">${esc(it.type)}</span>`, `<span class="tag key">Son : ${esc(it.son)}</span>`);
    tags.push(`<span class="tag">${it.lot === 1 ? eur(it.prix) + " pièce" : eur(it.prix) + " les " + it.lot}</span>`);
  } else {
    const p = enEuros(it);
    prix = p == null ? "<small>Prix non affiché</small>" : (it.devise === "USD" ? "≈ " : "") + eur(p) + (it.devise === "USD" ? ` <small>(${it.prix} $)</small>` : "");
  }
  if (genre === "acc") tags.push(`<span class="tag key">${esc(it.cat)}</span>`);
  if (genre === "base" || genre === "pret") {
    tags.push(`<span class="tag key">${TAILLES[it.taille].nom}</span>`, `<span class="tag key">${esc(it.matiere)}</span>`);
    tags.push(it.inclus.switches ? '<span class="tag ok">Monté</span>' : '<span class="tag">Barebone</span>');
    if (it.legendes === "FR") tags.push('<span class="tag ok">Touches AZERTY</span>');
    else if (it.legendes) tags.push(`<span class="tag warn">Touches ${it.legendes === "?" ? "à vérifier" : it.legendes}</span>`);
  }
  if (genre === "kc") tags.push(`<span class="tag key">Profil ${esc(it.profil)}</span>`, `<span class="tag key">${esc(it.matiere)}</span>`);
  tags = tags.concat((it.specs || []).map((s) => `<span class="tag">${esc(s)}</span>`));
  if (it.src === "recherche") tags.push('<span class="tag warn">Prix à confirmer</span>');
  return `<div class="card${choisi ? " sel" : ""}${it.stock === false ? " dim" : ""}">
    <div class="pic${it.img ? "" : " none"}">${img}
      <div class="badges"><span class="badge ${it.region}">${REGIONS[it.region]}</span>${stock}</div>
    </div>
    <div class="cbody">
      <div><div class="cname">${esc(it.nom)}</div><div class="cshop">${esc(it.boutique)}</div></div>
      <div class="cprice">${prix}</div>
      <div class="tags">${tags.join("")}</div>
      ${it.note ? `<div class="cnote">${esc(it.note)}</div>` : ""}
      <div class="cact">
        ${genre === "pret" ? "" : `<button class="btn main" data-genre="${genre}" data-id="${it.id}">${choisi ? "✓ Choisi (retirer)" : "Choisir"}</button>`}
        <a class="btn" href="${esc(it.url)}" target="_blank" rel="noopener">Voir la fiche ↗</a>
      </div>
    </div></div>`;
}

function grille(sel, liste, genre) {
  const l = filtrer(liste, genre);
  $(sel).innerHTML = l.length ? l.map((x) => carte(x, genre)).join("") : '<div class="empty">Rien ne correspond à ces filtres. Élargis les boutiques ou décoche « En stock seulement ».</div>';
}
function puces(sel, options, actif, clic) {
  $(sel).innerHTML = options.map(([v, nom]) => `<button class="chip${actif(v) ? " on" : ""}" data-v="${v}">${nom}</button>`).join("");
  $(sel).onclick = (e) => { const c = e.target.closest(".chip"); if (c) { clic(c.dataset.v); maj(); } };
}
function bascule(tab, v) { const i = tab.indexOf(v); if (i < 0) tab.push(v); else tab.splice(i, 1); }
function plus(sel, cle) {
  $(sel).innerHTML = "Chercher ailleurs : " + RECHERCHES[cle].map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("");
}

function recap() {
  const b = baseChoisie(), sw = parId(SWITCHES, etat.sw), kc = parId(KEYCAPS, etat.kc);
  const court = (x) => x.nom.split(" — ")[0];
  const slot = (titre, obj, alt) => `<span class="slot${obj || alt ? " ok" : ""}">${titre}<b>${obj ? esc(court(obj)) : alt || "à choisir"}</b></span>`;
  $("#recap-slots").innerHTML =
    slot("Base", b) +
    slot("Switches", sw, b && b.inclus.switches ? "fournis" : "") +
    slot("Keycaps", kc, b && b.legendes === "FR" ? "fournies" : "");
  const ls = lignes();
  const total = ls.reduce((s, l) => s + (l.montant || 0), 0);
  const approx = ls.some((l) => l.approx || l.montant == null);
  $("#recap-total").textContent = (approx ? "≈ " : "") + eur(total);
  const v = verifications();
  $("#recap-body").innerHTML =
    (ls.length ? ls.map((l) => `<div class="rline"><div class="what">${esc(l.titre)}<small>${esc(l.detail)} · <a href="${esc(l.url)}" target="_blank" rel="noopener">fiche ↗</a></small></div><div class="amt">${l.montant == null ? "?" : (l.approx ? "≈ " : "") + eur(l.montant)}</div></div>`).join("") : '<p class="hint">Ta sélection est vide. Commence par choisir une base.</p>') +
    `<ul class="checks">${v.map(([c, t]) => `<li class="${c}">${esc(t)}</li>`).join("")}</ul>
    <div class="ractions">
      <button class="btn" id="act-lien">Copier le lien de ce build</button>
      <button class="btn" id="act-liste">Copier la liste</button>
      <button class="btn" id="act-raz">Tout effacer</button>
    </div>
    <p class="fine">Prix relevés le ${RELEVE}, hors frais de port. Les prix et les stocks bougent : la fiche de la boutique fait foi.</p>`;
}

function maj() {
  puces("#f-tailles", Object.entries(TAILLES).map(([k, t]) => [k, t.nom]), (v) => etat.tailles.includes(v), (v) => bascule(etat.tailles, v));
  puces("#f-regions", Object.entries(REGIONS), (v) => etat.regions.includes(v), (v) => bascule(etat.regions, v));
  puces("#f-types", [["", "Tous"]].concat(TYPES.map((t) => [t, t])), (v) => etat.type === v, (v) => { etat.type = v; });
  puces("#f-cats", [["", "Tout"]].concat(CATS.map((c) => [c, c])), (v) => etat.cat === v, (v) => { etat.cat = v; });
  $("#f-stock").checked = etat.stock;
  $("#f-tri").value = etat.tri;

  const b = baseChoisie();
  $("#hint-switches").className = "hint";
  $("#hint-switches").innerHTML = b
    ? (b.inclus.switches ? "Ta base est livrée avec des switches : cette étape est <b>facultative</b>. " : "") + `Prix calculés pour <b>${besoinSwitches()} switches</b> (${TAILLES[b.taille].nom}).`
    : "Prix calculés pour <b>84 switches</b> (un 75 %). Choisis une base pour avoir le bon compte.";
  const hk = $("#hint-keycaps");
  if (b && b.legendes === "FR") { hk.className = "hint"; hk.innerHTML = "Ta base est livrée avec des touches AZERTY : cette étape est <b>facultative</b>."; }
  else if (b && b.inclus.keycaps) { hk.className = "hint warn"; hk.innerHTML = "Ta base est livrée avec des touches qui ne sont pas en AZERTY : prends un set ici pour avoir les bonnes gravures."; }
  else { hk.className = "hint"; hk.innerHTML = "Seulement des sets <b>ISO-FR</b> : toutes les touches françaises (é, è, ç, à, ù, &lt; &gt;) et l'Entrée haute sont dans la boîte."; }

  grille("#list-base", KITS, "base");
  grille("#list-prets", PRETS, "pret");
  grille("#list-switches", SWITCHES, "sw");
  grille("#list-keycaps", KEYCAPS, "kc");
  grille("#list-acc", ACCESSOIRES, "acc");
  recap();
  sauver();
}

// ---------- événements ----------
function copier(texte, bouton) {
  const fini = () => { const t = bouton.textContent; bouton.textContent = "Copié ✓"; setTimeout(() => (bouton.textContent = t), 1500); };
  if (navigator.clipboard) navigator.clipboard.writeText(texte).then(fini, () => prompt("Copie ce texte :", texte));
  else prompt("Copie ce texte :", texte);
}

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (tab) {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t === tab));
    document.querySelectorAll(".page").forEach((p) => p.classList.toggle("on", p.id === tab.dataset.tab));
    $("#recap").style.display = tab.dataset.tab === "builder" ? "" : "none";
    $("#filtres").style.display = tab.dataset.tab === "builder" || tab.dataset.tab === "prets" ? "" : "none";
    window.scrollTo(0, 0);
    return;
  }
  const choix = e.target.closest("button[data-genre]");
  if (choix) {
    const g = choix.dataset.genre, id = choix.dataset.id;
    if (g === "acc") bascule(etat.acc, id); else etat[g] = etat[g] === id ? null : id;
    maj();
    return;
  }
  if (e.target.closest("#recap-toggle")) {
    const ouvert = $("#recap").classList.toggle("open");
    $("#recap-toggle").setAttribute("aria-expanded", ouvert);
    return;
  }
  if (e.target.id === "act-lien") copier(lienPartage(), e.target);
  if (e.target.id === "act-liste") {
    const ls = lignes();
    const total = ls.reduce((s, l) => s + (l.montant || 0), 0);
    copier(ls.map((l) => `- ${l.titre} (${l.detail}) : ${l.montant == null ? "?" : eur(l.montant)}\n  ${l.url}`).join("\n") + `\nTotal estimé : ${eur(total)} (prix du ${RELEVE}, hors port)`, e.target);
  }
  if (e.target.id === "act-raz") { etat.base = etat.sw = etat.kc = null; etat.acc = []; history.replaceState(null, "", location.pathname); maj(); }
});
$("#f-stock").addEventListener("change", (e) => { etat.stock = e.target.checked; maj(); });
$("#f-tri").addEventListener("change", (e) => { etat.tri = e.target.value; maj(); });

// ---------- journal ----------
$("#journal-body").innerHTML =
  "<h2>Journal de développement</h2><p>Ce qui a été fait sur ce builder, dans l'ordre, et ce qui reste à faire.</p>" +
  JOURNAL.map((j) => `<div class="jentry"><h3>${esc(j.titre)}<time>${esc(j.date)}</time></h3><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("");

charger();
maj();
