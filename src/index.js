import "./styles.css";

import { ProjectManager } from "./project-manager.js";
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";
import { UIManager } from "./ui-manager.js";
import { loadStarterData } from "./starter-data.js";

// Load default welcome project
loadStarterData();
UIManager.renderUI();

// --- DOM ELEMENT REFERENCES ---

// Navigation & Sidebar
const newProjectBtn = document.querySelector(".btn--new-project");
const projectListContainer = document.querySelector(".aside__nav");
const projectItems = document.querySelectorAll(".project-item");

// Project Form Elements
const projectFieldWrapper = document.querySelector(".project-field-wrapper");
const projectForm = document.querySelector(".project-form");
const projectNameInput = document.querySelector("#project-name-input");
const cancelProjectBtn = document.querySelector(".btn--cancel-project");

// Main Display Area
const projectHeaderTitle = document.querySelector(".project-header");
const projectMetaInfo = document.querySelector(".project-meta-info");
const todoListContainer = document.querySelector(".todo-list");

// Todo Item Elements (Template/Static reference)
const todoItems = document.querySelectorAll(".todo-item");
const newTodoBtn = document.querySelector(".btn--new-todo");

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
  const projectItem = event.target.closest(".project-item");
  if (!projectItem) return;

  const projectId = projectItem.id;

  ProjectManager.updateCurrentProject(projectId);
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

  todoForm.reset();
  todoFormWrapper.style.display = "none";
  UIManager.renderUI();
});
// End
