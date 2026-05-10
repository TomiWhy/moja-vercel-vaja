// script.js

const btn = document.getElementById("btn");
const opis = document.getElementById("opis");

let clicked = false;

btn.addEventListener("click", () => {
  clicked = !clicked;

  if (clicked) {
    opis.textContent =
      "Gumb deluje in JavaScript se je uspešno izvedel.";

    btn.textContent = "Uspešno!";
  } else {
    opis.textContent =
      "To je enostavna vaja za deploy spletne aplikacije z uporabo HTML, CSS in JavaScripta.";

    btn.textContent = "Klikni me";
  }
});