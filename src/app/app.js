import { ProjectManager } from "./project-manager.js";
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";
import { UIManager } from "./ui-manager.js";
import { loadStarterData } from "./starter-data.js";

ProjectManager.retrieveData();

// Load default welcome project for first time usage
loadStarterData();
UIManager.renderUI();

// --- DOM ELEMENT REFERENCES ---

// Navigation & Sidebar
const newProjectBtn = document.querySelector(".btn--new-project");
const projDropdown = document.querySelector(".proj-dropdown-menu");
const todoDropdown = document.querySelector(".todo-dropdown-menu");

// Project Form Elements
const projectFieldWrapper = document.querySelector(".project-field-wrapper");
const projectForm = document.querySelector(".project-form");
const projectNameInput = document.querySelector("#project-name-input");
const cancelProjectBtn = document.querySelector(".btn--cancel-project");

const newTodoBtn = document.querySelector(".btn--new-todo");
const todoItemCheckbox = document.querySelector(".todo-item__checkbox");

// Todo Form Elements
const todoFormWrapper = document.querySelector(".todo-form-wrapper");
const todoForm = document.querySelector(".todo-form");
const todoTitleInput = document.querySelector("#todo-title-input");
const todoDescInput = document.querySelector("#todo-desc-input");
const todoDueInput = document.querySelector("#todo-due-input");
const todoPriorityInput = document.querySelector("#todo-priority-input");
const cancelTodoBtn = document.querySelector(".btn--cancel-todo");

// Updates current project on UI click
document.addEventListener("click", (event) => {
  // prevents DOM from re-rendering on clicking dropdown button
  if (event.target.matches(".project-item__btn")) return;

  const projectItem = event.target.closest(".project-item");

  if (!projectItem) return;

  const projectId = projectItem.dataset.id;

  ProjectManager.updateCurrentProject(projectId);
  ProjectManager.saveData();
  UIManager.renderUI();
});

// Project creation flow
newProjectBtn.addEventListener("click", () => {
  projectFieldWrapper.style.display = "block";
  projectNameInput.focus();
});

cancelProjectBtn.addEventListener("click", () => {
  projectForm.reset();
  projectFieldWrapper.style.display = "none";
});

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = projectNameInput.value.trim();
  if (!title) return;

  const newProj = createProject(title);

  ProjectManager.addProject(newProj);
  ProjectManager.updateCurrentProject(newProj.id);
  ProjectManager.saveData();

  projectForm.reset();
  projectFieldWrapper.style.display = "none";
  UIManager.renderUI();
});
// End

// Todo creation flow
newTodoBtn.addEventListener("click", () => {
  todoFormWrapper.style.display = "block";
  todoTitleInput.focus();
});

cancelTodoBtn.addEventListener("click", () => {
  todoForm.reset();
  todoFormWrapper.style.display = "none";
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Extract values from form inputs
  const title = todoTitleInput.value.trim();
  const description = todoDescInput.value.trim();
  const dueDate = todoDueInput.value;
  const priority = todoPriorityInput.value;

  if (!title) return;

  const newTodo = createTodo(title, description, dueDate, priority);

  const currentProject = ProjectManager.getCurrentProject();
  if (currentProject && typeof currentProject.addTodo === "function") {
    currentProject.addTodo(newTodo);
  }
  ProjectManager.saveData();

  todoForm.reset();
  todoFormWrapper.style.display = "none";
  UIManager.renderUI();
});
// End

// Toggle todo completion state
document.addEventListener("change", (event) => {
  if (!event.target.matches(".todo-item__checkbox")) return;

  const todoItem = event.target.closest(".todo-item");
  if (!todoItem) return;

  const todoId = todoItem.dataset.id;
  const isChecked = event.target.checked;
  const currentProject = ProjectManager.getCurrentProject();
  const targetTodo = currentProject?.getTargetTodo?.(todoId);

  if (!targetTodo) return;

  targetTodo.completed = isChecked;
  ProjectManager.saveData();
  UIManager.renderUI();
});


let todoId = "";

// Project and Todo deletion flow
document.addEventListener("click", (event) => {
  // close dropdown on clicking outside either dropdowns
  if (
    !projDropdown.contains(event.target) &&
    !event.target.matches(".project-item__btn")
  ) {
    projDropdown.style.display = "none";
  }
  if (
    !todoDropdown.contains(event.target) &&
    !event.target.matches(".todo-dropdown-btn")
  ) {
    todoDropdown.style.display = "none";
  }

  // get and update current project id on click to delete target project
  // position dropdown
  if (event.target.matches(".project-item__btn")) {
    const projectId = event.target.closest(".project-item").dataset.id;
    ProjectManager.updateCurrentProject(projectId);

    // position dropdown
    const rect = event.target.getBoundingClientRect();
    projDropdown.style.top = `${rect.bottom}px`;
    projDropdown.style.left = `${rect.right - 150}px`;

    projDropdown.style.display =
      projDropdown.style.display === "block" ? "none" : "block";
  }

  // get todo id
  if (event.target.matches(".todo-dropdown-btn")) {
    todoId = event.target.closest(".todo-item").dataset.id;

    // position dropdown
    const rect = event.target.getBoundingClientRect();
    todoDropdown.style.top = `${rect.bottom}px`;
    todoDropdown.style.left = `${rect.right - 150}px`;

    todoDropdown.style.display =
      todoDropdown.style.display === "block" ? "none" : "block";
  }

  // delete project on click
  if (event.target.matches(".proj-del-btn")) {
    projDropdown.style.display = "none";
    ProjectManager.deleteProject();
    ProjectManager.saveData();
    UIManager.renderUI();
  }
  
  // delete todo on click
  if (event.target.matches(".todo-del-btn")) {
    todoDropdown.style.display = "none";
    const currentProject = ProjectManager.getCurrentProject();
    currentProject.deleteTodo(todoId);
    ProjectManager.saveData();
    UIManager.renderUI();
  }
});
