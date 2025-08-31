let a, b;

// Nouvelle question
function newQuestion() {
  a = Math.floor(Math.random() * 10) + 1;
  b = Math.floor(Math.random() * 10) + 1;
  document.getElementById("question").innerText = `${a} × ${b} = ?`;
  const answerInput = document.getElementById("answer");
  answerInput.value = "";
  answerInput.focus();   // ✅ remet directement le curseur dans la case
  document.getElementById("result").innerText = "";
}

// Vérification réponse
function checkAnswer() {
  const userAnswer = parseInt(document.getElementById("answer").value);
  if (userAnswer === a * b) {
    document.getElementById("result").innerText = "✅ Bravo, c'est correct !";
  } else {
    document.getElementById("result").innerText = `❌ Mauvaise réponse. C'était ${a * b}`;
  }
}
document.getElementById("answer").addEventListener("input", function() {
    const userAnswer = parseInt(this.value);
    if (userAnswer === a * b) {
        document.getElementById("result").innerText = "✅ Bravo, c'est correct !";
    } else {
        document.getElementById("result").innerText = ""; // on attend Valider pour dire faux
    }
});


// Affichage table
// Affichage table (toujours centrée)
function showTable(n) {
  const popup = document.getElementById("popup");
  popup.innerHTML = `
    <h3>Table de ${n}</h3>
    <ul>
      ${Array.from({ length: 10 }, (_, i) =>
        `<li>${n} × ${i + 1} = ${n * (i + 1)}</li>`
      ).join("")}
    </ul>
  `;
  popup.classList.remove("hidden");

  // Fermer si clic à côté
  document.addEventListener("click", function handler(e) {
    if (!popup.contains(e.target) && !e.target.closest(".sidebar")) {
      popup.classList.add("hidden");
      document.removeEventListener("click", handler);
    }
  });
}
// Gestion ouverture/fermeture des tables
document.getElementById("toggleTables").addEventListener("click", function () {
  const list = document.getElementById("tablesList");
  list.classList.toggle("hidden");
});


newQuestion();



