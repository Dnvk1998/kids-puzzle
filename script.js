// --- Elements ---
const promptInput = document.getElementById("promptInput");
const answerBtn = document.getElementById("answerBtn");
const clearBtn = document.getElementById("clearBtn");
const historyBtn = document.getElementById("historyBtn");
const historyBox = document.getElementById("historyBox");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

const kidsModeBtn = document.getElementById("kidsModeBtn");
const kidsZone = document.getElementById("kidsZone");
const puzzleContainer = document.getElementById("puzzleContainer");

// --- History handling ---
function addToHistory(question, answer) {
  const item = document.createElement("p");
  item.textContent = `${question} → ${answer}`;
  historyList.appendChild(item);
}

clearHistoryBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
});

// --- Expression Solver (supports multiple, comma-separated) ---
function solveMultipleExpressions(input) {
  return input
    .split(",")
    .map((expr) => {
      try {
        return eval(expr.trim()); // safe enough for controlled puzzles
      } catch {
        return "Error";
      }
    })
    .join(", ");
}

// --- Answer Button ---
answerBtn.addEventListener("click", () => {
  const input = promptInput.value.trim();
  if (!input) return;

  const result = solveMultipleExpressions(input);
  addToHistory(input, result);

  // show inline below input
  let resultDiv = document.querySelector(".result");
  if (!resultDiv) {
    resultDiv = document.createElement("div");
    resultDiv.className = "result";
    promptInput.insertAdjacentElement("afterend", resultDiv);
  }
  resultDiv.textContent =
    result === "Error"
      ? "Error: Please check your input."
      : `Answer: ${result}`;
});

// --- Clear Button ---
clearBtn.addEventListener("click", () => {
  promptInput.value = "";
  const resultDiv = document.querySelector(".result");
  if (resultDiv) resultDiv.remove();
  if (!kidsZone.classList.contains("hidden")) {
    loadRandomPuzzles();
    // Hide prompt box when clearing in Kids Mode
    const promptSection = document.querySelector(".prompt-section");
    if (promptSection) promptSection.style.display = "none";
  }
});

// --- History Toggle ---
historyBtn.addEventListener("click", () => {
  if (historyBox.classList.contains("show")) {
    historyBox.classList.remove("show");
    setTimeout(() => historyBox.classList.add("hidden"), 400);
  } else {
    historyBox.classList.remove("hidden");
    setTimeout(() => historyBox.classList.add("show"), 10);
  }
});

// --- Kids Mode ---
const puzzles = [
  { q: "5 + 3", a: "8" },
  { q: "10 - 6", a: "4" },
  { q: "7 x 2", a: "14" },
  { q: "12 ÷ 4", a: "3" },
  { q: "9 + 6", a: "15" },
  { q: "15 - 7", a: "8" },
  { q: "3 x 5", a: "15" },
  { q: "18 ÷ 3", a: "6" },
  { q: "4 + 9", a: "13" },
  { q: "20 - 9", a: "11" },
  { q: "6 x 3", a: "18" },
  { q: "24 ÷ 8", a: "3" },
  { q: "8 x 7", a: "56" },
  { q: "100 - 45", a: "55" },
  { q: "21 ÷ 7", a: "3" },
  { q: "11 + 22", a: "33" },
  { q: "14 x 2", a: "28" },
  { q: "81 ÷ 9", a: "9" },
  { q: "17 + 5", a: "22" },
  { q: "30 - 12", a: "18" },
  { q: "9 x 9", a: "81" },
  { q: "64 ÷ 8", a: "8" },
  { q: "25 + 25", a: "50" },
  { q: "50 - 23", a: "27" },
  { q: "7 x 8", a: "56" },
  { q: "72 ÷ 8", a: "9" },
  { q: "13 + 19", a: "32" },
  { q: "40 - 17", a: "23" },
  { q: "5 x 12", a: "60" },
  { q: "90 ÷ 10", a: "9" },
  { q: "16 + 14", a: "30" },
  { q: "100 - 99", a: "1" },
  { q: "8 x 8", a: "64" },
  { q: "56 ÷ 7", a: "8" },
  { q: "22 + 33", a: "55" },
  { q: "60 - 40", a: "20" },
  { q: "6 x 7", a: "42" },
  { q: "49 ÷ 7", a: "7" },
  { q: "15 + 15", a: "30" },
  { q: "80 - 60", a: "20" },
  { q: "4 x 11", a: "44" },
  { q: "99 ÷ 11", a: "9" },
  { q: "55 * 2", a: "110" },
];

function loadRandomPuzzles() {
  puzzleContainer.innerHTML = "";
  // Only show one random puzzle at a time, like chatgpt
  const randomPuzzle = puzzles[Math.floor(Math.random() * puzzles.length)];

  const card = document.createElement("div");
  card.className = "puzzle-card";

  const q = document.createElement("p");
  q.textContent = `Q: ${randomPuzzle.q}`;
  card.appendChild(q);

  const input = document.createElement("input");
  input.placeholder = "Your answer...";
  card.appendChild(input);

  const button = document.createElement("button");
  button.textContent = "Show Answer";
  card.appendChild(button);

  const clearPuzzleBtn = document.createElement("button");
  clearPuzzleBtn.textContent = "Clear";
  clearPuzzleBtn.style.marginLeft = "8px";
  card.appendChild(clearPuzzleBtn);

  const answerDiv = document.createElement("div");
  answerDiv.className = "answer";
  card.appendChild(answerDiv);

  function showAnswer() {
    if (input.value.trim() === "") {
      answerDiv.textContent = `The correct answer is: ${randomPuzzle.a}`;
      answerDiv.style.color = "#007bff";
    } else if (input.value.trim() === randomPuzzle.a) {
      answerDiv.textContent = "✔️ Correct answer!";
      answerDiv.style.color = "#28a745";
    } else {
      answerDiv.textContent = `❌ Wrong answer! The correct answer is: ${randomPuzzle.a}`;
      answerDiv.style.color = "#dc3545";
    }
    answerDiv.style.display = "block";
  }
  button.addEventListener("click", showAnswer);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      showAnswer();
    }
  });
  input.addEventListener("input", () => {
    answerDiv.textContent = "";
    answerDiv.style.display = "none";
  });
  clearPuzzleBtn.addEventListener("click", () => {
    loadRandomPuzzles();
  });

  puzzleContainer.appendChild(card);
}

kidsModeBtn.addEventListener("click", () => {
  kidsZone.classList.toggle("hidden");
  document.body.classList.toggle("kids-theme");
  // Hide prompt box in Kids Mode
  const promptSection = document.querySelector(".prompt-section");
  const historyBtn = document.getElementById("historyBtn");
  if (!kidsZone.classList.contains("hidden")) {
    loadRandomPuzzles();
    kidsModeBtn.textContent = "Normal Mode";
    if (promptSection) promptSection.style.display = "none";
    if (historyBtn) historyBtn.style.display = "none";
  } else {
    kidsModeBtn.textContent = "Kids Mode";
    if (promptSection) promptSection.style.display = "";
    if (historyBtn) historyBtn.style.display = "";
  }
});

// --- Enter vs Shift+Enter ---
promptInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    answerBtn.click();
  }
});

// --- Close history panel when clicking outside ---
document.addEventListener("mousedown", (e) => {
  if (
    historyBox.classList.contains("show") &&
    !historyBox.contains(e.target) &&
    e.target !== historyBtn
  ) {
    historyBox.classList.remove("show");
    setTimeout(() => historyBox.classList.add("hidden"), 400);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = "logo.svg";
  document.head.appendChild(link);
});
