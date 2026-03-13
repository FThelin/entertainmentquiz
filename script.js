const categorySelect = document.querySelector("#category-select");
const difficultySelect = document.querySelector("#difficulty-select");
const nextQuestionButton = document.querySelector(".next-question");
const guessButton = document.querySelector("guess");
const questionText = document.querySelector(".question");
const answersList = document.querySelector(".answers");
const scoreText = document.querySelector(".score span");
const turnsText = document.querySelector(".turns span");
const winningText = document.querySelector(".winning");

let score = 0;
let turns = 0;
let isAbleToGuess = true;

async function generateQuestion() {
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;

  const question = await fetchQuestion(category, difficulty);
  renderQuestion(question);
}

async function fetchQuestion(category, difficulty) {
  try {
    const response = await fetch(
      `https://opentdb.com/api.php?amount=1&category=${category}&difficulty=${difficulty}&type=multiple`,
    );

    if (!response.ok) {
      throw new Error("Data not found");
    }

    const data = await response.json();
    return data.results[0];
  } catch (error) {
    console.log(error.message);
  }
}

function renderQuestion(question) {
  isAbleToGuess = true;
  answersList.innerHTML = "";
  questionText.textContent = question.question;
  const allAnswers = [...question.incorrect_answers, question.correct_answer];
  allAnswers.sort(() => Math.random() - 0.5);

  for (const answer of allAnswers) {
    const answerItem = document.createElement("li");
    answerItem.textContent = answer;
    answerItem.addEventListener("click", (e) =>
      checkAnswer(
        answer,
        question.correct_answer,
        e.target,
        question.difficulty,
      ),
    );
    answersList.appendChild(answerItem);
  }
}

function checkAnswer(answer, correctAnswer, element, difficulty) {
  if (isAbleToGuess) {
    if (answer === correctAnswer) {
      element.classList.add("correct");
      calculateScore(difficulty);
    } else {
      element.classList.add("incorrect");
      gameOver();
    }
  }
  isAbleToGuess = false;
}

function calculateScore(difficulty) {
  switch (difficulty) {
    case "easy": {
      score++;
      break;
    }
    case "medium": {
      score += 2;
      break;
    }
    case "hard": {
      score += 3;
      break;
    }
    default: {
      break;
    }
  }
  scoreText.textContent = score.toString();
  turns++;
  turnsText.textContent = turns.toString();

  if (score > 10) {
    gameOver();
  }

  if (score === 10) {
    winningText.textContent = "DU VANN";
    gameOver();
  }
}

function gameOver() {
  score = 0;
  turns = 0;
  scoreText.textContent = score.toString();
  turnsText.textContent = turns.toString();
}

nextQuestionButton.addEventListener("click", generateQuestion);
