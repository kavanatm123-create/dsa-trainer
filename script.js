let streak = localStorage.getItem("streak") || 0;
document.getElementById("streak").innerText = streak;

function generateProblem() {
  let level = document.getElementById("difficulty").value;
  let list = problems[level];

  let random = Math.floor(Math.random() * list.length);
  let problem = list[random];

  document.getElementById("problem-box").innerHTML =
    "<h3>" + problem + "</h3>";

  updateStreak();
}

function updateStreak() {
  streak++;
  localStorage.setItem("streak", streak);
  document.getElementById("streak").innerText = streak;
}