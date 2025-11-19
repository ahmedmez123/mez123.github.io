// document.getElementById("C0015").addEventListener("input", function () {
//   this.valeu = this.valeu.replace(/[^a-zA-Z0-9]/g, "");
// });
const listeAgence = [
  "0015-agence dbk",
  "0006-agence adekar",
  "0010-agence lekhdaria",
  "0015-agence la toure",
  "0015-agence 1 nouvembre",
  "0015-agence boukhalfa",
  "0015-agence les bouaziz",
  "0010-agence bouira ville",
  "0010-agence bouira 01",
  "0010-agence bouira 02",
  "0006-agence adekar 02",
  "0006-bijia ville 01",
  "0006-bijia ville 02",
  "0006-bijia ville 03",
  "0015-agence dbk 05",
];
function name(params) {}
const selectAgence = document.getElementById("agence");
listeAgence.forEach(function (a) {
  const opt = document.createElement("option");
  opt.value = a;
  opt.textContent = a;
  selectAgence.appendChild(opt);
});

// FONCTIONS UTILITAIRES
function onlyLettersNumbers(str) {
  str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return str.replace(/[^A-Z0-9]/g, "");
}

// CHAMPS
const nom = document.getElementById("nom");
const reference = document.getElementById("reference");
const compte = document.getElementById("compte");
const morale = document.getElementById("morale");
const nin = document.getElementById("nin");
const nif = document.getElementById("nif");
const btn = document.getElementById("btnSubmit");

const divNIN = document.getElementById("divNIN");
const divNIF = document.getElementById("divNIF");

// VALIDATIONS

// NOM : majuscule + pas de caractères spéciaux
nom.addEventListener("input", () => {
  nom.value = onlyLettersNumbers(nom.value.toUpperCase());
  verifyForm();
});

// RÉFÉRENCE : majuscule + max 20 + no special chars
reference.addEventListener("input", () => {
  reference.value = onlyLettersNumbers(reference.value.toUpperCase()).slice(
    0,
    20
  );
  verifyForm();
});

// COMPTE : doit commencer par 0015
compte.addEventListener("input", () => {
  compte.value = compte.value.replace(/[^0-9]/g, "");
  verifyForm();
});

// PERSONNE MORALE
morale.addEventListener("change", () => {
  if (morale.checked) {
    divNIN.classList.add("hidden");
    divNIF.classList.remove("hidden");
  } else {
    divNIF.classList.add("hidden");
    divNIN.classList.remove("hidden");
  }
  verifyForm();
});

// Vérification NIN
nin.addEventListener("blur", () => {
  let val = nin.value.replace(/[^0-9]/g, "");
  val = val.padStart(18, "0"); // compléter avec zéros
  nin.value = val;
  verifyForm();
});

// Vérification NIF
nif.addEventListener("input", () => {
  nif.value = nif.value.replace(/[^0-9]/g, "");
  verifyForm();
});

// -------------------- VALIDATION FINALE --------------------
function verifyForm() {
  let ok = true;

  if (!selectAgence.value) ok = false;
  if (nom.value.length < 3) ok = false;
  if (reference.value.length === 0) ok = false;
  if (!compte.value.startsWith("0015")) ok = false;

  if (morale.checked) {
    if (nif.value.length < 2) ok = false;
  } else {
    if (nin.value.length !== 18) ok = false;
  }

  btn.disabled = !ok;
}
