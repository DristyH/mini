function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  const date = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  document.getElementById("clock").textContent = time;
  document.getElementById("date").textContent = date;
}

setInterval(updateClock, 1000);
updateClock();
document.getElementById("btn").addEventListener("click", () => {
  const randomColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
  document.body.style.background = randomColor;
});
