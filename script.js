// -----------------
// Sayfa 1 için
// -----------------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const alertBox = document.getElementById("alertBox");

// -----------------
// Sayfa 2 için
// -----------------
const taskInput2 = document.getElementById("taskInput2");
const addTaskBtn2 = document.getElementById("addTaskBtn2");
const taskList2 = document.getElementById("taskList2");

// LocalStorage'dan yükle
let tasksPage1 = JSON.parse(localStorage.getItem("tasksPage1")) || [];
let tasksPage2 = JSON.parse(localStorage.getItem("tasksPage2")) || [];

// -----------------
// SAYFA 1
// -----------------
if (addTaskBtn) {
  // Var olan görevleri ekrana bas
  tasksPage1.forEach((t, i) => addTaskToDOM(taskList, t.text, t.done, i + 1, tasksPage1, "tasksPage1"));

  addTaskBtn.addEventListener("click", addTaskPage1);
  taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTaskPage1();
  });
}

function addTaskPage1() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasksPage1.push({ text: taskText, done: false });
  localStorage.setItem("tasksPage1", JSON.stringify(tasksPage1));

  if (tasksPage1.length > 10) {
    alertBox.classList.remove("d-none");
    setTimeout(() => {
      window.location.href = "extra.html";
    }, 2000);
    return;
  }

  addTaskToDOM(taskList, taskText, false, tasksPage1.length, tasksPage1, "tasksPage1");
  taskInput.value = "";
}

// -----------------
// SAYFA 2
// -----------------
if (addTaskBtn2) {
  // Var olan görevleri ekrana bas
  tasksPage2.forEach((t, i) => addTaskToDOM(taskList2, t.text, t.done, i + 1, tasksPage2, "tasksPage2"));

  addTaskBtn2.addEventListener("click", addTaskPage2);
  taskInput2.addEventListener("keypress", e => {
    if (e.key === "Enter") addTaskPage2();
  });
}

function addTaskPage2() {
  const taskText = taskInput2.value.trim();
  if (taskText === "") return;

  tasksPage2.push({ text: taskText, done: false });
  localStorage.setItem("tasksPage2", JSON.stringify(tasksPage2));

  addTaskToDOM(taskList2, taskText, false, tasksPage2.length, tasksPage2, "tasksPage2");
  taskInput2.value = "";
}

// -----------------
// ORTAK FONKSİYONLAR
// -----------------
function addTaskToDOM(list, text, done, index, taskArray, storageKey) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = `${index}. ${text}`;
  if (done) span.classList.add("done");

  const btns = document.createElement("div");

  const doneBtn = document.createElement("button");
  doneBtn.className = "btn btn-success btn-sm me-2";
  doneBtn.textContent = "✔";
  doneBtn.onclick = () => {
    span.classList.toggle("done");
    taskArray[index - 1].done = !taskArray[index - 1].done;
    localStorage.setItem(storageKey, JSON.stringify(taskArray));
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "🗑";
  deleteBtn.onclick = () => {
    li.remove();
    taskArray.splice(index - 1, 1);
    localStorage.setItem(storageKey, JSON.stringify(taskArray));
    renumberTasks(list);
  };

  btns.appendChild(doneBtn);
  btns.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(btns);

  list.appendChild(li);
}

function renumberTasks(list) {
  const items = list.querySelectorAll("li span");
  items.forEach((span, i) => {
    let originalText = span.textContent.split(". ").slice(1).join(". ");
    span.textContent = `${i + 1}. ${originalText}`;
  });
}
