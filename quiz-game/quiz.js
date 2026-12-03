// Store each question and its correct answer together in an array of objects.
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which CSS property changes the color of text?",
    answer: "color"
  },
  {
    question: "What does CPU stand for?",
    answer: "central processing unit"
  },
  {
    question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
    answer: "let"
  },
  {
    question: "What decimal number is the binary value 101?",
    answer: "5"
  }
];

// Ask each question, check the answer, and keep track of the score.
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];
    const response = prompt(currentQuestion.question);

    // A null response means the participant pressed Cancel.
    if (response === null) {
      alert(`Quiz cancelled. Your score so far is ${score} out of ${quizQuestions.length}.`);
      return;
    }

    // Ignore capitalization and extra spaces when checking the response.
    const userAnswer = response.toLowerCase().trim();
    const correctAnswer = currentQuestion.answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Nice work.");
    } else {
      alert(`Not quite. The correct answer is: ${currentQuestion.answer}`);
    }
  }

  // Show the final result after all questions have been answered.
  alert(`Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz when this file is pasted into the browser console.
runQuiz();

