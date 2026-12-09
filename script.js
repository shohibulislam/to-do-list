const dateEl = document.querySelector("#date");
const addTaskBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector("#task-list");
const completedTask = document.querySelector("#completed-task");
const totalTask = document.querySelector("#total-task");
const validationBox = document.querySelector("#validation-msg");

// date
function formatDate(date = new Date()) {
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const year = date.getFullYear();

  return `${weekday}, ${month} ${year}`;
}
if (dateEl) dateEl.textContent = formatDate(new Date());

// validation msg
const validate = (msg) => {
  if (validationBox) {
    validationBox.textContent = `${msg}`;

    setTimeout(() => {
      validationBox.textContent = "";
    }, 4000);
  }
};

// task title
const taskTitle = document.querySelector("#task-title");
if (taskTitle) {
  taskTitle.addEventListener("input", () => {
    const text = taskTitle.value.trim() || taskTitle.placeholder || "";
    if (text.length == 20) {
      validate("List title must be at most 20 characters.");
    }
  });
}

let totalTaskCount = 0;
let completedTaskCount = 0;
let activeTask = false;

const timeFormat = (date = new Date()) =>
  date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  });

// add task function
const addTaskFunction = (task) => {
  const li = document.createElement("li");

  const now = new Date();
  const currTime = timeFormat(now);

  li.innerHTML = `
    <div
      class="flex justify-between text-[1rem] py-[0.625rem] border-t border-[#d9dfd8]"
    >
      <label class="flex items-center gap-[0.625rem]">
        <input
          type="checkbox"
          class="checkbox flex items-center justify-center w-[1.125rem] h-[1.125rem] cursor-default accent-[#1b5948]"
        />
        
        <span class="flex items-center gap-[0.625rem]">
          <span class="task-text select-none"></span>
          <span class="task-issued select-none text-[#546763] text-[0.875rem]"></span>
        </span>
      </label>
      <button type="button" title="Delete task" class="cursor-pointer">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `;

  const checkBoxEl = li.querySelector(".checkbox");
  const taskTextEl = li.querySelector(".task-text");
  const taskIssuedEl = li.querySelector(".task-issued");
  const deleteBtnEl = li.querySelector("button");

  if (taskTextEl) taskTextEl.textContent = `${task}`;
  if (taskIssuedEl) taskIssuedEl.textContent = `${currTime}`;

  if (checkBoxEl) {
    checkBoxEl.addEventListener("change", () => {
      taskTextEl.classList.toggle("line-through", checkBoxEl.checked);
      taskTextEl.classList.toggle("opacity-50", checkBoxEl.checked);
      if (checkBoxEl.checked) completedTaskCount++;
      else if (!checkBoxEl.checked && completedTaskCount > 0)
        completedTaskCount--;

      updateCounter();
    });
  }

  if (deleteBtnEl) {
    deleteBtnEl.addEventListener("click", () => {
      if (totalTaskCount > 0) totalTaskCount--;
      if (checkBoxEl.checked && completedTaskCount > 0) completedTaskCount--;

      li.remove();

      if (taskList.children.length == 0) {
        activeTask = false;
        taskList.innerHTML = `
        <li
          class="text-[#546763] text-[0.875rem] py-[0.625rem] border-t border-[#d9dfd8]"
        >
          No tasks yet.
        </li>
        `;
      }

      updateCounter();
    });
  }

  taskList.appendChild(li);
};

// update counter
const updateCounter = () => {
  completedTask.textContent = completedTaskCount;
  totalTask.textContent = totalTaskCount;
};

// add task btn
if (addTaskBtn) {
  addTaskBtn.addEventListener("click", (e) => {
    const taskInputEl = document.querySelector("#task-input");
    const taskValue = taskInputEl ? taskInputEl.value.trim() : "";

    if (taskValue === "") {
      validate("Task cannot be empty.");
      return;
    }

    if (taskValue.length < 10) {
      validate("Must be at least 10 characters.");
      return;
    }
    if (taskValue.length > 30) {
      validate("Must be 30 characters or fewer.");
      return;
    }

    if (!activeTask) {
      taskList.textContent = "";
      activeTask = true;
    }

    addTaskFunction(taskValue);

    totalTaskCount++;
    updateCounter();

    if (taskInputEl) taskInputEl.value = "";
  });
}
