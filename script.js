"use strict";
 
// JEUX : ajoutez le code de votre jeu juste sous cette ligne
// ----- Clicker -----
const clickerBtn = document.getElementById("clicker-btn");
const clickerReset = document.getElementById("clicker-reset");
const clickerScore = document.getElementById("clicker-score");

let clicks = 0;
 
clickerBtn.addEventListener("click", () => {
  clicks += 1;
  clickerScore.textContent = clicks;
});
 
clickerReset.addEventListener("click", () => {
  clicks = 0;
  clickerScore.textContent = clicks;
});
