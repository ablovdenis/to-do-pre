let items = [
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
  try {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    return savedTasks;
  }
  catch {
    localStorage.clear();
    return items;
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
    const items = getTasksFromDOM();
    saveTasks(items);
  });

  deleteButton.addEventListener("click", () => {
    clone.remove();
    const items = getTasksFromDOM();
    saveTasks(items);
  });

  
  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    const items = getTasksFromDOM();
    saveTasks(items);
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

items = loadTasks();

// Добавил занесение пустых строк и строк, состоящих только из
// пробелов, в список плохих элементов для последующего удаления
// из хранилища (на случай, если пользователь попытается добавить
// некорректную строку в хранилище напрямую):
const badItems = [];
items.forEach((item, key) => {
  if(item.trim() === "") {
    badItems.push(key);
  }
  else {
    const node = createItem(item);
    listElement.append(node);
  }
});

badItems.forEach((key) => {
  items.splice(key, key);
})

badItems.splice(0);

saveTasks(items);

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = inputElement.value.trim();
  if (value === "") {
    return;
  }
  const node = createItem(inputElement.value);
  listElement.prepend(node);
  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = "";
});