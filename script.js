// script.js

const columns = document.querySelectorAll(".task-list");

let draggedTask = null;

// DRAG EVENTS
function addDragEvents(task){

  task.addEventListener("dragstart", () => {

    draggedTask = task;

    setTimeout(() => {
      task.style.display = "none";
    }, 0);

  });

  task.addEventListener("dragend", () => {

    setTimeout(() => {
      task.style.display = "flex";
      draggedTask = null;
    }, 0);

  });

}

// COLUMN DROP EVENTS
columns.forEach((column) => {

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", () => {

    if(draggedTask){
      column.appendChild(draggedTask);
    }

  });

});

// ADD TASK
function addTask(columnId){

  const input = document.getElementById(`${columnId}-input`);

  const taskText = input.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  // CREATE TASK
  const task = document.createElement("div");
  task.classList.add("task");
  task.setAttribute("draggable", "true");

  // TASK TEXT
  const text = document.createElement("span");
  text.classList.add("task-text");
  text.innerText = taskText;

  // DELETE BUTTON
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerText = "X";

  // DELETE TASK
  deleteBtn.addEventListener("click", () => {
    task.remove();
  });

  // APPEND
  task.appendChild(text);
  task.appendChild(deleteBtn);

  // ADD DRAG
  addDragEvents(task);

  // ADD TO COLUMN
  document.getElementById(columnId).appendChild(task);

  // CLEAR INPUT
  input.value = "";

}