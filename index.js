const items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
  const raw = localStorage.getItem("tasks");
  if (raw === null) {
    return;
  }
  let savedTasks;
  try {
    savedTasks = JSON.parse(raw);
  }
  catch {
    localStorage.removeItem("tasks");
    return;
  }
  if (Array.isArray(savedTasks)) {
    const clean = savedTasks.filter((item) => {
      return (typeof item === "string" && item.trim() !== "");
    });
    items.splice(0);
    items.push(...clean);
  }
  else {
    localStorage.removeItem("tasks");
  }
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(
    ".to-do__item-button_type_duplicate",
  );
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  
  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    if (textElement.textContent.trim() === "") {
      clone.remove();
    }
    saveTasks(getTasksFromDOM());
  });

  textElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (textElement.textContent.trim() === "") {
        return;
      }
      textElement.blur();
    }
  });

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  
  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
  const tasks = [];
  itemsNamesElements.forEach((item) => {
    tasks.push(item.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


loadTasks();

items.forEach((item, key) => {
  const node = createItem(item);
  listElement.append(node);
});

saveTasks(items);

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = inputElement.value.trim();
  if (value === "") {
    return;
  }
  const node = createItem(inputElement.value);
  listElement.prepend(node);
  items.splice(0);
  getTasksFromDOM().forEach((item) => {
    items.push(item);
  })
  saveTasks(items);
  inputElement.value = "";
});