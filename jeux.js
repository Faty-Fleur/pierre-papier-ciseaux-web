const texteOrdi = document.querySelector("#choix-ordi");
const texteVerdict = document.querySelector("#verdict");
const texteScore = document.querySelector("#score");
let scoreJoueur = 0;
let scoreOrdi = 0;

function choixOrdinateur() {
  const options = ["pierre", "papier", "ciseaux"];
  return options[Math.floor(Math.random() * 3)];
}

function afficherScore() {
  texteScore.textContent = "Vous : " + scoreJoueur + " | Ordinateur : " + scoreOrdi;
}

function jouer(choixJoueur) {
  const choixOrdi = choixOrdinateur();
  texteOrdi.textContent = "L'ordinateur a choisi : " + choixOrdi;

  if (choixJoueur === choixOrdi) {
    texteVerdict.textContent = "Égalité !";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "papier" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "papier")
  ) {
    texteVerdict.textContent = "Bravo, vous avez gagné !";
    scoreJoueur++;
  } else {
    texteVerdict.textContent = "Perdu, l'ordinateur gagne !";
    scoreOrdi++;
  }
  afficherScore();
}

document.querySelector("#btn-pierre").addEventListener("click", () => jouer("pierre"));
document.querySelector("#btn-papier").addEventListener("click", () => jouer("papier"));
document.querySelector("#btn-ciseaux").addEventListener("click", () => jouer("ciseaux"));
document.querySelector("#btn-rejouer").addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  texteOrdi.textContent = "";
  texteVerdict.textContent = "";
  afficherScore();
});