const CIRCUMFERENCE = 2 * Math.PI * 90;

const modeButtons = document.querySelectorAll(".mode-btn");
const timerDisplay = document.getElementById("timerDisplay");
const ringProgress = document.getElementById("ringProgress");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const streakEl = document.getElementById("streak");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const celebration = document.getElementById("celebration");
const celebrationClose = document.getElementById("celebrationClose");
const dingSound = document.getElementById("dingSound");

ringProgress.style.strokeDasharray = CIRCUMFERENCE;

let currentMode = "focus";
let totalSeconds = 25 * 60;
let secondsLeft = totalSeconds;
let timerInterval = null;
let isRunning = false;

function todayKey() {
  return "focus-streak-" + new Date().toISOString().slice(0, 10);
}

function loadStreak() {
  return parseInt(localStorage.getItem(todayKey()) || "0", 10);
}

function bumpStreak() {
  const next = loadStreak() + 1;
  localStorage.setItem(todayKey(), String(next));
  renderStreak();
}

function renderStreak() {
  const count = loadStreak();
  streakEl.textContent = `🔥 ${count} session${count === 1 ? "" : "s"} today`;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(secondsLeft);
  const fraction = secondsLeft / totalSeconds;
  ringProgress.style.strokeDashoffset = CIRCUMFERENCE * (1 - fraction);
}

function setMode(mode, minutes) {
  currentMode = mode;
  totalSeconds = minutes * 60;
  secondsLeft = totalSeconds;
  stopTimer();
  updateDisplay();

  modeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.mode === mode));
  document.body.classList.remove("mode-focus", "mode-short", "mode-long");
  document.body.classList.add(`mode-${mode}`);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  startBtn.textContent = "Start";
}

function toggleTimer() {
  if (isRunning) {
    stopTimer();
    return;
  }
  isRunning = true;
  startBtn.textContent = "Pause";
  timerInterval = setInterval(() => {
    secondsLeft -= 1;
    updateDisplay();
    if (secondsLeft <= 0) {
      completeSession();
    }
  }, 1000);
}

function completeSession() {
  stopTimer();
  secondsLeft = 0;
  updateDisplay();
  if (currentMode === "focus") {
    bumpStreak();
  }
  playDing();
  celebration.classList.add("show");
}

function playDing() {
  dingSound.currentTime = 0;
  dingSound.play().catch(() => {});
}

function resetTimer() {
  stopTimer();
  secondsLeft = totalSeconds;
  updateDisplay();
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setMode(btn.dataset.mode, parseInt(btn.dataset.minutes, 10));
  });
});

startBtn.addEventListener("click", toggleTimer);
resetBtn.addEventListener("click", resetTimer);
celebrationClose.addEventListener("click", () => celebration.classList.remove("show"));

// Tasks

function loadTasks() {
  return JSON.parse(localStorage.getItem("focus-tasks") || "[]");
}

function saveTasks(tasks) {
  localStorage.setItem("focus-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      const current = loadTasks();
      current[index].done = checkbox.checked;
      saveTasks(current);
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const del = document.createElement("button");
    del.className = "task-delete";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      const current = loadTasks();
      current.splice(index, 1);
      saveTasks(current);
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(del);
    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  const tasks = loadTasks();
  tasks.push({ text, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
});

// Init
document.body.classList.add("mode-focus");
updateDisplay();
renderStreak();
renderTasks();
