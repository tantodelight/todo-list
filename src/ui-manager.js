import { ProjectManager } from "./project-manager.js";

const projectListDOM = document.querySelector(".project-list");
const todoListDOM = document.querySelector(".todo-list");
const projectHeaderDOM = document.querySelector(".project-header");
const projectMetaInfo = document.querySelector(".project-meta-info");

export class UIManager {
  static renderUI() {
    this.renderProjects();
    this.renderTodos();
  }

  static renderProjects() {
    const projects = ProjectManager.getProjects();
    const currentProject = ProjectManager.getCurrentProject();

    projectListDOM.innerHTML = "";

    if (projects.length > 0) {
      projects.forEach((project) => {
        const isActive =
          currentProject && project.id === currentProject.id
            ? "project-item--active"
            : "";

        const projectItemComponent = `
                    <div class="project-item ${isActive}" id="${project.id}">
                        <div class="project-item__title">${project.title}</div>
                    </div>
                `;

        projectListDOM.insertAdjacentHTML("beforeend", projectItemComponent);
      });
    }
    projectHeaderDOM.textContent = currentProject ? currentProject.title : "";
  }

  static renderTodos() {
    const currentProject = ProjectManager.getCurrentProject();
    const todos = currentProject ? currentProject.getTodoList() : [];

    projectMetaInfo.textContent = `${todos.length} active task(s)`;
    todoListDOM.innerHTML = "";

    if (todos.length > 0) {
      todos.forEach((todo) => {
        const todoItemComponent = `
                    <div class="todo-item" id="${todo.id}">
                        <div class="main-content-wrapper">
                            <div class="todo-item__main-content">
                                <div class="todo-item__title">${todo.title}</div>
                                <div class="todo-item__desc">${todo.description}</div>
                            </div>
                            <div class="delete-item-icon">🗑️</div>
                        </div>
                        <div class="todo-item__meta">
                            <div class="todo-item__due-date">Due Date: ${todo.dueDate}</div>
                            <div class="todo-item__priority todo-item__priority--${todo.priority ? todo.priority.toLowerCase() : "low"}">Priority: ${todo.priority}</div>
                        </div>
                    </div>
                `;

        todoListDOM.insertAdjacentHTML("beforeend", todoItemComponent);
      });
    }
  }
}
