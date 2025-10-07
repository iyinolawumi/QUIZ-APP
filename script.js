const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const quizBox = document.getElementById("quiz-box");

let questions = [];
let currentIndex = 0;
let score = 0;
const totalQuestions = 40;

// Fetch 40 questions from Open Trivia DB
async function loadQuestions() {
  try {
    const res = await fetch(`https://opentdb.com/api.php?amount=${totalQuestions}&type=multiple`);
    const data = await res.json();
    questions = data.results.map(q => {
      const allAnswers = [...q.incorrect_answers, q.correct_answer];
      // Shuffle answers
      return {
        question: q.question,
        correct: q.correct_answer,
        answers: allAnswers.sort(() => Math.random() - 0.5)
      };
    });
    showQuestion();
  } catch (err) {
    questionEl.textContent = "Failed to load questions. Try again!";
  }
}

function showQuestion() {
  if (currentIndex >= totalQuestions) {
    endQuiz();
    return;
  }

  const currentQ = questions[currentIndex];
  questionEl.innerHTML = currentQ.question;
  answersEl.innerHTML = "";
  progressEl.textContent = `Question ${currentIndex + 1} of ${totalQuestions}`;

  currentQ.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.classList.add("answer-btn");
    btn.innerHTML = answer;
    btn.onclick = () => handleAnswer(answer === currentQ.correct);
    answersEl.appendChild(btn);
  });
}

function handleAnswer(isCorrect) {
  if (isCorrect) score++;
  currentIndex++;
  showQuestion();
}

function endQuiz() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `You scored ${score} out of ${totalQuestions}`;
}

loadQuestions();


