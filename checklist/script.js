function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
  document.getElementById("current-date").textContent = now.toDateString();
}
setInterval(updateClock, 1000);
updateClock();

const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const warningBox = document.getElementById("warning-box");

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('.task').forEach(task => {
    const name = task.querySelector('span').textContent;
    const time = task.querySelector('input[type="text"]').value;
    tasks.push({ name, time });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(name, timeValue = "") {
  const taskElement = document.createElement("div");
  taskElement.className = "task";

  const left = document.createElement("div");
  left.style.display = "flex";
  left.style.alignItems = "center";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.style.marginRight = "10px";

  const span = document.createElement("span");
  span.textContent = name;
  span.style.cursor = "pointer";


  span.addEventListener("click", () => {
    span.contentEditable = true;   
    span.focus();
  });

  span.addEventListener("blur", () => {
    span.contentEditable = false;
    saveTasks();
  });

  left.appendChild(checkbox);
  left.appendChild(span);


  const timeInput = document.createElement("input");
timeInput.type = "text";
timeInput.placeholder = "00:00-00:00";
timeInput.value = timeValue;
timeInput.style.padding = "5px";
timeInput.style.border = "1px solid #aaa";
timeInput.style.borderRadius = "5px";
timeInput.style.fontSize = "14px";
timeInput.style.minWidth = "60px";
timeInput.style.outline = "none";

// span برای محاسبه عرض
const spanSizer = document.createElement("span");
spanSizer.style.visibility = "hidden";
spanSizer.style.position = "absolute";
spanSizer.style.whiteSpace = "pre";
spanSizer.style.fontSize = "14px";
document.body.appendChild(spanSizer);

// تابع تنظیم عرض
function adjustWidth() {
  spanSizer.textContent = timeInput.value || timeInput.placeholder;
  timeInput.style.width = (spanSizer.offsetWidth + 20) + "px";
}

// تنظیم اولیه و هنگام تایپ
adjustWidth();
timeInput.addEventListener("input", adjustWidth);


  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.style.marginLeft = "8px";
  deleteBtn.style.background = "#e74c3c";
  deleteBtn.style.color = "#fff";
  deleteBtn.style.border = "none";
  deleteBtn.style.borderRadius = "5px";
  deleteBtn.style.padding = "4px 8px";
  deleteBtn.style.cursor = "pointer";

  deleteBtn.onclick = () => {
    taskElement.remove();
    saveTasks();
  };

  const right = document.createElement("div");
  right.style.display = "flex";
  right.style.alignItems = "center";

  right.appendChild(timeInput);
  right.appendChild(deleteBtn);

  taskElement.appendChild(left);
  taskElement.appendChild(right);
  taskList.appendChild(taskElement);

 
  timeInput.addEventListener("change", saveTasks);
  checkbox.addEventListener("change", saveTasks);
}

// بررسی هشدار برای همه تسک‌ها
setInterval(() => {
  const now = new Date();
  const allTasks = document.querySelectorAll(".task");

  allTasks.forEach(task => {
    const checkbox = task.querySelector('input[type="checkbox"]');
    const timeInput = task.querySelector('input[type="text"]');
    const timeStr = timeInput.value.trim();

    if (!timeStr.match(/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/)) return;

    const [startStr, endStr] = timeStr.split("-");
    const [startHour, startMin] = startStr.split(":").map(Number);
    const [endHour, endMin] = endStr.split(":").map(Number);

    const startTime = new Date();
    startTime.setHours(startHour, startMin, 0, 0);

    const endTime = new Date();
    endTime.setHours(endHour, endMin, 0, 0);

    const nowMs = now.getTime();

   
    if (nowMs >= startTime.getTime() && nowMs <= endTime.getTime() && !checkbox.checked) {
      if (endTime.getTime() - nowMs <= 5 * 60 * 1000) {
       
        warningBox.textContent = "You are losing your time";  
        warningBox.style.color = "red";
      } else {
        
        warningBox.textContent = "Time is running out!"; 
        warningBox.style.color = "orange";
      }
    }

    if (checkbox.checked) {
      warningBox.textContent = "Excellent"; 
      warningBox.style.color = "green";
    }
  });
}, 1000);  // هر ۱ ثانیه بررسی وضعیت

addBtn.addEventListener("click", () => {
  const name = taskInput.value.trim();
  if (name === "") return;
  addTask(name);
  saveTasks();
  taskInput.value = "";
});

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(t => addTask(t.name, t.time));
}
loadTasks();
