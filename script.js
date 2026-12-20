const questions = [
  {
    category: "GEOGRAPHY",
    prompt: "Which ocean is the largest on Earth?",
    answers: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correct: 2,
    fact: "The Pacific covers more area than all of Earth's land combined."
  },
  {
    category: "SCIENCE",
    prompt: "What is the chemical symbol for gold?",
    answers: ["Ag", "Au", "Gd", "Go"],
    correct: 1,
    fact: "Au comes from the Latin word aurum, meaning gold."
  },
  {
    category: "NATURE",
    prompt: "What is the only mammal capable of true flight?",
    answers: ["Flying squirrel", "Sugar glider", "Bat", "Colugo"],
    correct: 2,
    fact: "Bats are the only mammals that can sustain powered flight."
  },
  {
    category: "HISTORY",
    prompt: "The ancient city of Petra is in which present-day country?",
    answers: ["Egypt", "Jordan", "Greece", "Morocco"],
    correct: 1,
    fact: "Petra, famous for its rock-cut architecture, is in southern Jordan."
  },
  {
    category: "SPACE",
    prompt: "Which planet has the most moons confirmed so far?",
    answers: ["Jupiter", "Saturn", "Neptune", "Uranus"],
    correct: 1,
    fact: "Saturn currently holds the record for the most confirmed moons."
  }
];

const sampleStandings = [
  { country: "Japan", flag: "🇯🇵", score: 82 },
  { country: "Canada", flag: "🇨🇦", score: 68 },
  { country: "India", flag: "🇮🇳", score: 54 }
];

const countrySelect = document.querySelector("#country-select");
const selectedFlag = document.querySelector("#selected-flag");
const startButton = document.querySelector("#start-button");
const quizContent = document.querySelector("#quiz-content");
const questionCount = document.querySelector("#question-count");
const progressDots = [...document.querySelectorAll("#progress-dots span")];
const standingsRows = document.querySelector("#standings-rows");
let currentQuestion = 0;
let correctAnswers = 0;
let answered = false;

countrySelect.addEventListener("change", () => {
  selectedFlag.textContent = countrySelect.selectedOptions[0].dataset.flag;
});

startButton.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestion = 0;
  correctAnswers = 0;
  answered = false;
  progressDots.forEach((dot) => dot.classList.remove("active", "complete"));
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const question = questions[currentQuestion];
  questionCount.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / 05`;
  progressDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentQuestion);
    dot.classList.toggle("complete", index < currentQuestion);
  });
  quizContent.innerHTML = `
    <span class="question-category">${question.category} / GENERAL KNOWLEDGE</span>
    <h3 class="question-title">${question.prompt}</h3>
    <div class="answer-list" role="group" aria-label="Choose your answer">
      ${question.answers.map((answer, index) => `
        <button class="answer-button" type="button" data-answer="${index}">
          <span class="answer-key">${String.fromCharCode(65 + index)}</span>${answer}
        </button>
      `).join("")}
    </div>
    <p class="answer-feedback" id="answer-feedback" aria-live="polite"></p>
    <button class="next-button" id="next-button" type="button" hidden>Next question <span aria-hidden="true">→</span></button>
  `;
  quizContent.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)));
  });
  quizContent.querySelector("#next-button").addEventListener("click", nextQuestion);
  quizContent.querySelector(".answer-button").focus();
}

function selectAnswer(answerIndex) {
  if (answered) return;
  answered = true;
  const question = questions[currentQuestion];
  const isCorrect = answerIndex === question.correct;
  if (isCorrect) correctAnswers += 1;
  const buttons = [...quizContent.querySelectorAll(".answer-button")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    else if (index === answerIndex) button.classList.add("incorrect");
  });
  const feedback = quizContent.querySelector("#answer-feedback");
  feedback.textContent = `${isCorrect ? "That's right!" : "Not quite."} ${question.fact}`;
  if (!isCorrect) feedback.classList.add("wrong");
  const nextButton = quizContent.querySelector("#next-button");
  nextButton.hidden = false;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See your result →" : "Next question →";
  nextButton.focus();
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }
  showResult();
}

function showResult() {
  questionCount.textContent = "ROUND COMPLETE";
  progressDots.forEach((dot) => {
    dot.classList.remove("active");
    dot.classList.add("complete");
  });
  const country = countrySelect.value;
  const flag = countrySelect.selectedOptions[0].dataset.flag;
  saveBestScore(country, flag, correctAnswers);
  const message = correctAnswers === 5
    ? "Flawless! A perfect round of world-class trivia."
    : correctAnswers >= 3
      ? "Nicely done. Your curiosity is doing your country proud."
      : "A good warm-up. There's always another round to play.";
  quizContent.innerHTML = `
    <span class="question-category">ROUND COMPLETE / ${country.toUpperCase()}</span>
    <span class="result-score">${correctAnswers}<small> / 5 correct</small></span>
    <p class="result-copy">${message} Your result is saved in this browser, just for fun.</p>
    <div class="result-actions">
      <button class="button button-dark" id="play-again" type="button">Play again <span aria-hidden="true">↻</span></button>
      <a class="button button-outline" href="#standings">See standings <span aria-hidden="true">↓</span></a>
    </div>
  `;
  quizContent.querySelector("#play-again").addEventListener("click", startQuiz);
  renderStandings();
}

function saveBestScore(country, flag, score) {
  try {
    const saved = JSON.parse(localStorage.getItem("worldQuizScores") || "{}");
    saved[country] = {
      flag,
      score: Math.max(score, saved[country]?.score ?? 0)
    };
    localStorage.setItem("worldQuizScores", JSON.stringify(saved));
  } catch (error) {
    console.warn("Could not save your score in this browser.", error);
  }
}

function renderStandings() {
  let savedScores = {};
  try {
    savedScores = JSON.parse(localStorage.getItem("worldQuizScores") || "{}");
  } catch (error) {
    console.warn("Could not read saved scores from this browser.", error);
  }
  const rows = [...sampleStandings];
  Object.entries(savedScores).forEach(([country, result]) => {
    const existing = rows.find((row) => row.country === country);
    if (existing) {
      existing.score = Math.max(existing.score, Math.round((result.score / 5) * 100));
      existing.user = true;
    } else {
      rows.push({ country, flag: result.flag, score: Math.round((result.score / 5) * 100), user: true });
    }
  });
  rows.sort((a, b) => b.score - a.score);
  standingsRows.innerHTML = rows.slice(0, 5).map((row, index) => `
    <div class="table-row${row.user ? " user-row" : ""}">
      <span class="rank">${String(index + 1).padStart(2, "0")}</span>
      <span class="country-name"><span>${row.flag}</span> ${row.country}</span>
      <span class="score-bar"><i style="--score: ${row.score}%"></i></span>
      <span class="sample-label">${row.user ? "YOUR BEST" : "SAMPLE"}</span>
    </div>
  `).join("");
}
