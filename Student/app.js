//for grading
function calculateGrade() {
  const marks = parseFloat(document.getElementById("marks").value);
  const result = document.getElementById("result");
  let grade;

  if (isNaN(marks) || marks < 0 || marks > 100) {
    result.textContent = "Please enter a valid number between 0 and 100.";
    result.style.color = "#ffcccb";
    return;
  }

  if (marks >= 90) grade = "A+";
  else if (marks >= 80) grade = "A";
  else if (marks >= 70) grade = "B";
  else if (marks >= 60) grade = "C";
  else if (marks >= 50) grade = "D";
  else grade = "F";

  result.textContent = `Your Grade: ${grade}`;
  result.style.color = "#00ffcc";
}
//start quizing
const quizData = [
  {
    q: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language",
    ],
    ans: 0,
  },
  {
    q: "Which language is used for styling web pages?",
    options: ["CSS", "Python", "C++"],
    ans: 0,
  },
  {
    q: "Which is not a JavaScript Framework?",
    options: ["React", "Angular", "Python"],
    ans: 2,
  },
];
let currentQ = 0,
  score = 0;
function startQuiz() {
  document.getElementById("quiz-result").textContent = "";
  document.getElementById("startQuizBtn").style.display = "none";
  showQues();
}

function showQues() {
  if (currentQ >= quizData.length) {
    document.getElementById("question").textContent = "Quiz Finished!";
    document.getElementById("options").innerHTML = "";
    document.getElementById(
      "quiz-result"
    ).textContent = `Your Score: ${score}/${quizData.length}`;
    document.getElementById("startQuizBtn").style.display = "block";
    currentQ = 0;
    score = 0;
    return;
  }
  const qData = quizData[currentQ];
  document.getElementById("question").textContent = qData.q;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  qData.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      if (i === qData.ans) score++;
      currentQ++;
      showQues();
    };
    optionsDiv.appendChild(btn);
  });
}

function sendMessage() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("form-result");

  if (!name || !email || !message) {
    result.textContent = "Please fill all fields.";
    result.style.color = "#ffcccb";
    return;
  }

  result.textContent = `Thank you, ${name}! Your message has been sent.`;
  result.style.color = "#00ffcc";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}
