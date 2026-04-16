const questions = [
  {
    question: "What is JavaScript?",
    options: ["Language", "Database", "OS", "Browser"],
    answer: "Language"
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Home Tool Markup Language",
      "None"
    ],
    answer: "Hyper Text Markup Language"
  }
];

let current = 0;
let score = 0;
let selected = false;
let time = 10;
let timer;

function startTimer() {
  time = 10;
  document.getElementById("timer").innerText = time;

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;

    if (time === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function loadQuestion() {
  clearInterval(timer);
  startTimer();

  selected = false;

  const q = questions[current];

  document.getElementById("question").innerText = q.question;
  document.getElementById("progress").innerText =
    `Question ${current + 1}/${questions.length}`;

  // progress bar
  let percent = ((current) / questions.length) * 100;
  document.getElementById("progressFill").style.width = percent + "%";

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("option");

    btn.onclick = () => selectOption(btn, opt);

    optionsDiv.appendChild(btn);
  });
}

function selectOption(button, option) {
  if (selected) return;

  selected = true;
  clearInterval(timer);

  const correctAnswer = questions[current].answer;
  const allButtons = document.querySelectorAll(".option");

  allButtons.forEach(btn => {
    if (btn.innerText === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (option === correctAnswer) {
    score++;
  } else {
    button.classList.add("wrong");
  }
}

function nextQuestion() {
  if (!selected) clearInterval(timer);

  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("question").innerText = "Quiz Finished 🎉";
  document.getElementById("options").innerHTML = "";

  let percentage = (score / questions.length) * 100;

  document.getElementById("score").innerText =
    `Your Score: ${score} / ${questions.length} (${percentage.toFixed(0)}%)`;

  document.getElementById("timer").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("restartBtn").style.display = "block";

  document.getElementById("progressFill").style.width = "100%";
}

function restartQuiz() {
  current = 0;
  score = 0;

  document.getElementById("timer").style.display = "block";
  document.getElementById("nextBtn").style.display = "block";
  document.getElementById("restartBtn").style.display = "none";
  document.getElementById("score").innerText = "";

  loadQuestion();
}

loadQuestion();