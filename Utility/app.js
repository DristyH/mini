function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;
  const result = document.getElementById("bmi-result");

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    result.textContent = "Please enter valid numbers.";
    result.style.color = "#ffcccb";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let status;

  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 25) status = "Normal";
  else if (bmi < 30) status = "Overweight";
  else status = "Obese";

  result.textContent = `BMI: ${bmi} (${status})`;
  result.style.color = "#00ffcc";
}

let timer;
let timeLeft = 0;
function startTimer() {
  const seconds = parseInt(document.getElementById("seconds").value);
  const display = document.getElementById("timer-display");

  if (isNaN(seconds) || seconds <= 0) {
    display.textContent = "Enter a valid time.";
    return;
  }

  clearInterval(timer);
  timeLeft = seconds;

  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      display.textContent = "Time’s up!";
    } else {
      let mins = Math.floor(timeLeft / 60);
      let secs = timeLeft % 60;
      display.textContent = `${String(mins).padStart(2, "0")}:${String(
        secs
      ).padStart(2, "0")}`;
      timeLeft--;
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  document.getElementById("timer-display").textContent = "Timer stopped.";
}

