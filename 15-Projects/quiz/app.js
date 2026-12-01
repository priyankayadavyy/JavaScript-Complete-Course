const questions = [
  { question: "Which keyword declares a block-scoped variable?", choices: ["let", "print", "echo"], answer: 0 },
  { question: "What does === compare?", choices: ["Value and type", "Only type", "Only value"], answer: 0 },
  { question: "Which method transforms array items?", choices: ["map", "alert", "prompt"], answer: 0 }
];
let current = 0;
let score = 0;
let answered = false;
const question = document.querySelector("#question");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const scoreLabel = document.querySelector("#score");
const nextButton = document.querySelector("#next");

function renderQuestion() {
  answered = false;
  question.textContent = questions[current].question;
  answers.replaceChildren();
  feedback.textContent = "";
  nextButton.hidden = true;

  questions[current].choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      if (index === questions[current].answer) {
        score += 1;
        feedback.textContent = "Correct!";
      } else {
        feedback.textContent = "Try the next one!";
      }
      scoreLabel.textContent = `Score: ${score}/${questions.length}`;
      nextButton.hidden = false;
    });
    answers.append(button);
  });
}

nextButton.addEventListener("click", () => {
  current += 1;
  if (current < questions.length) {
    renderQuestion();
    return;
  }
  question.textContent = "Quiz complete!";
  answers.replaceChildren();
  feedback.textContent = `Final score: ${score}/${questions.length}`;
  nextButton.hidden = true;
});
scoreLabel.textContent = `Score: 0/${questions.length}`;
renderQuestion();
