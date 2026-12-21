// script.js - comportement de mon site personnel (INGANI EVANO)
//
// Ce même fichier sert aux 3 pages (index, loisirs, contact).
// Chaque page le charge avec :  <script src="script.js" defer></script>
// Chaque bloc vérifie d'abord que l'élément existe sur la page (if ...) :
// ainsi, aucune erreur dans la console quand un élément est absent.


const NOM = "INGANI EVANO";
const ANNEE_NAISSANCE = 2007; // ← remplace null par ton année de naissance (ex. 2007)

function saluer() {
  const heure = new Date().getHours();
  if (heure < 18) {
    return `Bonjour, je suis ${NOM} !`;
  }
  return `Bonsoir, je suis ${NOM} !`;
}

function calculerAge(annee) {
  return new Date().getFullYear() - annee;
}

console.log(saluer());
if (ANNEE_NAISSANCE !== null) {
  console.log("Âge :", calculerAge(ANNEE_NAISSANCE));
}

// Page d'accueil : écrire la salutation dans <p id="salutation"></p>
const zone = document.querySelector("#salutation");
if (zone) {
  zone.textContent = saluer();
}

// Page des loisirs : générer la liste dans <ol id="liste-loisirs"></ol>
const loisirs = [
  { nom: "Football",    detail: "" },
  { nom: "Cinéma",      detail: "" },
  { nom: "Animé",       detail: "" },
  { nom: "Jeux Vidéo",  detail: "" },
];
// detail est facultatif : écris par exemple detail: "ton texte" pour afficher "Football — ton texte"

const liste = document.querySelector("#liste-loisirs");
if (liste) {
  loisirs.forEach((l) => {
    const li = document.createElement("li");
    li.textContent = l.detail ? `${l.nom} — ${l.detail}` : l.nom;
    liste.append(li);
  });
}


/* ===== Étape 15 : le thème sombre (bouton <button id="btn-theme">) ===== */

const btnTheme = document.querySelector("#btn-theme");

// Au chargement : réappliquer le choix mémorisé (valable sur les 3 pages)
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}

// Le texte du bouton annonce ce qui se passera au prochain clic
function majTexteBouton() {
  if (btnTheme) {
    const sombre = document.body.classList.contains("sombre");
    btnTheme.textContent = sombre ? "Thème clair" : "Thème sombre";
  }
}
majTexteBouton();

if (btnTheme) {
  btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("sombre");
    const sombre = document.body.classList.contains("sombre");
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
    majTexteBouton();
  });
}


const form = document.querySelector("form");
const message = document.querySelector("#message");
const compteur = document.querySelector("#compteur");
const merci = document.querySelector("#confirmation");

if (form && message && compteur && merci) {
  const max = message.maxLength; // 500, lu dans ton HTML (maxlength="500")

  // À chaque frappe : afficher le nombre de caractères
  message.addEventListener("input", () => {
    const n = message.value.length;
    compteur.textContent = `${n} / ${max}`;
  });

  // À l'envoi : bloquer le rechargement, confirmer, vider le formulaire
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const champNom = document.querySelector("#nom");
    const nom = champNom.value.trim();
    merci.textContent = `Merci ${nom}, message bien préparé.`;
    form.reset();
    compteur.textContent = `0 / ${max}`;
  });
}