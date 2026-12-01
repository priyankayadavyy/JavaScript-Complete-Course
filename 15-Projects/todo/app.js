const form = document.querySelector("#form");
const input = document.querySelector("#task");
const list = document.querySelector("#list");

function addTask(text) {
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const taskText = document.createElement("span");
  const removeButton = document.createElement("button");

  checkbox.type = "checkbox";
  taskText.textContent = text;
  checkbox.addEventListener("change", () => {
    taskText.style.textDecoration = checkbox.checked ? "line-through" : "none";
  });
  removeButton.type = "button";
  removeButton.textContent = "Delete";
  removeButton.addEventListener("click", () => item.remove());

  label.append(checkbox, taskText);
  item.append(label, removeButton);
  list.append(item);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
  input.focus();
});
