import { ProjectManager } from "./project-manager.js";

const projectListDOM = document.querySelector(".project-list");
const todoListDOM = document.querySelector(".todo-list");
const projectHeaderDOM = document.querySelector(".project-header");
const projectMetaInfo = document.querySelector(".project-meta-info");
const newTodoBtn = document.querySelector(".btn--new-todo");
const todoFormWrapper = document.querySelector(".todo-form-wrapper");
const projectFieldWrapper = document.querySelector(".project-field-wrapper");

export class UIManager {
  static renderUI() {
    this.renderProjects();
    this.renderTodos();
  }

  static renderProjects() {
    const projects = ProjectManager.getProjects();
    const currentProject = ProjectManager.getCurrentProject();

    if (!currentProject) {
      newTodoBtn.style.display = "none";
      projectMetaInfo.style.display = "none";
      todoFormWrapper.style.display = "none";
      projectFieldWrapper.style.display = "none";
    } else {
      newTodoBtn.style.display = "block";
      projectMetaInfo.style.display = "block";
    }

    projectListDOM.innerHTML = "";

    if (projects.length > 0) {
      projects.forEach((project) => {
        const isActive =
          currentProject && project.id === currentProject.id
            ? "project-item--active"
            : "";

        const projectItemComponent = `
                    <div class="project-item ${isActive}" data-id="${project.id}">
                        <div class="project-item__title">${project.title}</div>
                        <button class="project-item__btn">&vellip;</button>
                    </div>
                `;

        projectListDOM.insertAdjacentHTML("beforeend", projectItemComponent);
      });
    }
    projectHeaderDOM.textContent = currentProject
      ? currentProject.title
      : "No Currently Opened Project";
  }

  static renderTodos() {
    const currentProject = ProjectManager.getCurrentProject();
    const todos = currentProject ? currentProject.getTodoList() : [];
    const activeTodos = todos.filter((todo) => !todo.completed );
    projectMetaInfo.textContent = `${activeTodos.length} active task(s)`;
    todoListDOM.innerHTML = "";

    if (todos.length > 0) {
      newTodoBtn.style.display = "block";
      todos.forEach((todo) => {
        const todoItemComponent = `
                    <div class="todo-item ${todo.completed ? "todo-item--completed" : ""}" data-id="${todo.id}">
                        <div class="todo-main">
                            <div class="main-content-wrapper">
                                <div class="todo-item__left">
                                    <input 
                                        type="checkbox" 
                                        class="todo-item__checkbox" 
                                        aria-label="Mark ${todo.title} as completed"
                                        ${todo.completed ? "checked" : ""}
                                    />
                                    <div class="todo-item__main-content">
                                        <div class="todo-item__title">${todo.title}</div>
                                        <div class="todo-item__desc">${todo.description}</div>
                                    </div>
                                </div>
                                <button class="todo-dropdown-btn">&vellip;</button>
                            </div>
                            <div class="todo-item__meta">
                                <div class="todo-item__due-date">Due Date: ${todo.dueDate}</div>
                                <div class="todo-item__priority todo-item__priority--${todo.priority ? todo.priority.toLowerCase() : "low"}">Priority: ${todo.priority}</div>
                            </div>
                        </div>
                    </div>
                `;

        todoListDOM.insertAdjacentHTML("beforeend", todoItemComponent);
      });
    }
  }
}
