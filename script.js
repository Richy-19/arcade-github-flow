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
const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const guessMsg = document.getElementById("guess-msg");
const secret = Math.floor(Math.random() * 100);
let tries = 0;
 
guessBtn.addEventListener("click", () => {
  const guess = Number(guessInput.value);
  tries += 1;
 
  if (guess < secret) {
guessMsg.textContent = "Plus grand !";
  } else if (guess > secret) {
    guessMsg.textContent = "Plus petit !";
  } else {
    guessMsg.textContent = "Bravo ! Trouvé en " + tries + " essais.";
  }
});
