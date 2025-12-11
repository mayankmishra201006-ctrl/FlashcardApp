const flashcards = [
  { question: "What is HTML?", answer: "HTML stands for HyperText Markup Language." },
  { question: "What is CSS?", answer: "CSS is used for styling web pages." },
  { question: "What is JavaScript?", answer: "JavaScript makes web pages interactive." },
  { question: "What is a variable?", answer: "A variable stores data values." },
  { question: "What is a function?", answer: "A function is a block of reusable code." }
];

let currentIndex = 0;
// This controls whether answer is shown. It persists across Next/Prev.
let isAnswerVisible = false;

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

function loadCard() {
  // Set text for current card
  questionEl.textContent = flashcards[currentIndex].question;
  answerEl.textContent = flashcards[currentIndex].answer;

  // Show or hide the answer based on isAnswerVisible (persisted state)
  if (isAnswerVisible) {
    answerEl.style.display = "block";
    showBtn.textContent = "Hide Answer";
  } else {
    answerEl.style.display = "none";
    showBtn.textContent = "Show Answer";
  }

  // Optional: disable prev/next at edges (keeps UI nicer)
  prevBtn.disabled = (currentIndex === 0);
  nextBtn.disabled = (currentIndex === flashcards.length - 1);
}

showBtn.addEventListener("click", () => {
  // toggle visibility and button text
  isAnswerVisible = !isAnswerVisible;
  if (isAnswerVisible) {
    answerEl.style.display = "block";
    showBtn.textContent = "Hide Answer";
  } else {
    answerEl.style.display = "none";
    showBtn.textContent = "Show Answer";
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    loadCard();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadCard();
  }
});

// initial render
loadCard();
