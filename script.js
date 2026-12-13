const listContainer = document.querySelector("#grid-container");
const addListBtn = document.querySelector("#add-list-btn");

// empty task state
const emptyState = (text) => {
  const li = document.createElement("li");

  li.className =
    "empty-state text-[#546763] text-[0.875rem] py-[0.625rem] border-t border-[#d9dfd8]";
  li.textContent = text;
  return li;
};

const listEmptyState = (text) => {
  const p = document.createElement("p");
  p.className =
    "list-empty-state mx-auto md:mx-0 lg:mx-0 w-fit p-[3rem] text-center border border-[#d9dfd8] rounded-[0.625rem] bg-[#fffefa]";
  p.textContent = text;
  return p;
};

// list/task issued
const timeFormat = (date = new Date()) =>
  date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  });

let currTime = timeFormat(new Date());

// add list function
const addListFunction = () => {
  const gridEmpty = listContainer.querySelector(".list-empty-state");
  if (gridEmpty) gridEmpty.remove();
  const div = document.createElement("div");

  div.className =
    "flex flex-col min-w-0 bg-[#fffefa] w-full px-[1rem] py-[0.875rem] border border-[#d9dfd8] rounded-[1rem]";

  div.innerHTML = `
    <div>
      <div class="flex items-center justify-between">
        <input
          type="text"
          placeholder="Untitled List"
          maxlength="30"
          value="New List"
          class="task-title text-[1.2rem] font-bold mb-[0.25rem] rounded-[0.25rem] w-full outline-none"
        />
        <button type="button" title="Delete list" class="delete-list cursor-pointer text-[0.825rem] p-2 rounded-[0.5rem] transition-colors duration-200 hover:text-[#872b2b] hover:bg-[#f7aae650]">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div
        class="flex items-center justify-between text-[#546763] text-[0.875rem] mb-[0.625rem]"
      >
        <p>
          <span class="completed-task">0</span> of
          <span class="total-task">0</span> completed
        </p>
        <time class="list-date"></time>
      </div>
    </div>
    <ul class="task-list flex-1">
      <li
        class="empty-state text-[#546763] text-[0.875rem] py-[0.625rem] border-t border-[#d9dfd8]"
      >
        No tasks yet.
      </li>
    </ul>

    <div
      class="validation-msg flex justify-center items-center text-center h-[25px] text-[0.875rem] text-red-500 transition-opacity duration-200 ease-in-out"
    ></div>

    <div class="flex items-center gap-[0.5rem] pt-[0.625rem] mt-auto">
      <input
        type="text"
        placeholder="Add a task..."
        maxlength="40"
        class="task-input min-w-0 flex-1 text-[0.875rem] py-[0.45rem] px-[0.75rem] w-full border border-[#d9dfd8] rounded-[0.5rem] focus:outline-[#1b5948]"
      />
      <button
        type="submit"
        class="add-task-btn cursor-pointer text-[0.875rem] py-[0.45rem] px-[0.75rem] border border-[#d9dfd8] rounded-[0.5rem] text-[#1b5948] font-[600] transition-colors duration-100 hover:bg-[#E9F2EB]"
      >
        Add task
      </button>
    </div>
  `;

  const titleInput = div.querySelector(".task-title");
  const completedEl = div.querySelector(".completed-task");
  const totalEl = div.querySelector(".total-task");
  const dateEl = div.querySelector(".list-date");
  const taskListEl = div.querySelector(".task-list");
  const taskInputEl = div.querySelector(".task-input");
  const addTaskBtnEl = div.querySelector(".add-task-btn");
  const deleteListBtn = div.querySelector(".delete-list");
  const validationBox = div.querySelector(".validation-msg");

  let validationTimer = null;
  let totalTaskCount = 0;
  let completedTaskCount = 0;

  const validate = (msg) => {
    if (validationBox) {
      validationBox.textContent = `${msg}`;

      clearTimeout(validationTimer);
      validationTimer = setTimeout(() => {
        validationBox.textContent = "";
      }, 4000);
    }
  };

  if (deleteListBtn) {
    deleteListBtn.addEventListener("click", () => {
      div.remove();
      if (listContainer && listContainer.children.length == 0)
        listContainer.appendChild(listEmptyState("No lists yet."));
    });
  }

  currTime = timeFormat(new Date());
  if (dateEl) {
    dateEl.textContent = currTime;
  }

  // update counter
  const updateCounter = () => {
    if (completedEl) completedEl.textContent = completedTaskCount;
    if (totalEl) totalEl.textContent = totalTaskCount;
  };

  // add task function
  const addTaskFunction = (task) => {
    const emptyEl = taskListEl.querySelector(".empty-state");
    if (emptyEl) emptyEl.remove();

    const li = document.createElement("li");

    li.innerHTML = `
      <div
        class="flex justify-between text-[1rem] py-[0.625rem] border-t border-[#d9dfd8]"
      >
        <label class="flex items-start flex-1 min-w-0 gap-[0.625rem]">
          <div class="checkbox flex shrink-0 items-center justify-center  p-2 ">
            <input
              type="checkbox"
              class="w-[1.125rem] h-[1.125rem] cursor-default accent-[#1b5948]"
            />
          </div>
          
          <span class="flex flex-wrap items-center gap-[0.625rem] flex-1 min-w-0">
            <span class="task-text select-none min-w-0 max-w-full break-words"></span>
            <span class="task-issued shrink-0 select-none text-[#546763] text-[0.875rem]"></span>
          </span>
        </label>
        <button type="button" title="Delete task" class="cursor-pointer shrink-0 text-[0.825rem] p-2 rounded-[0.5rem] h-fit w-fit transition-colors duration-200 hover:text-[#872b2b] hover:bg-[#f7aae650]">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;

    const checkBoxEl = li.querySelector(".checkbox");
    const taskTextEl = li.querySelector(".task-text");
    const taskIssuedEl = li.querySelector(".task-issued");
    const deleteBtnEl = li.querySelector("button");

    if (taskTextEl) taskTextEl.textContent = task;
    currTime = timeFormat(new Date());
    if (taskIssuedEl) taskIssuedEl.textContent = currTime;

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
        updateCounter();

        if (taskListEl.children.length == 0)
          taskListEl.appendChild(emptyState("No tasks yet."));
      });
    }

    taskListEl.appendChild(li);
    totalTaskCount++;
    updateCounter();
  };

  // handle add task btn
  const handleAddTask = () => {
    const taskValue = taskInputEl ? taskInputEl.value.trim() : "";

    if (taskValue === "") {
      validate("Task cannot be empty.");
      return;
    }

    if (taskValue.length < 3) {
      validate("Must be at least 3 characters.");
      return;
    }

    if (taskValue.length > 40) {
      validate("Must be 40 characters or fewer.");
      return;
    }

    addTaskFunction(taskValue);
    if (taskInputEl) taskInputEl.value = "";
  };

  if (addTaskBtnEl) {
    addTaskBtnEl.addEventListener("click", handleAddTask);
  }

  if (taskInputEl) {
    taskInputEl.addEventListener("keydown", (e) => {
      if (e.key == "Enter") handleAddTask();
    });
  }

  listContainer.appendChild(div);
  return div;
};

if (addListBtn) {
  addListBtn.addEventListener("click", () => {
    addListFunction();
  });
}



const yearEl = document.querySelector("#credit-year");
yearEl.textContent = new Date().getFullYear();
