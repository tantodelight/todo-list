import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

export class ProjectManager {
  static _projectArray = [];
  static _currentProject = "";

  static addProject(project) {
    this._projectArray.push(project);
  }

  static updateCurrentProject(id) {
    this._currentProject =
      this._projectArray.find((proj) => proj.id === id) || "";
  }

  // Deletes the project matching the current project's id
  static deleteProject() {
    if (!this._currentProject) return;

    const targetId = this._currentProject.id;
    const currentIndex = this._projectArray.findIndex(
      (proj) => proj.id === targetId,
    );

    this._projectArray = this._projectArray.filter(
      (proj) => proj.id !== targetId,
    );

    if (this._projectArray.length === 0) {
      this._currentProject = "";
      return;
    }

    // update current project on deletion
    const nextIndex = Math.min(currentIndex, this._projectArray.length - 1);
    this._currentProject = this._projectArray[nextIndex];
  }

  static getProjects() {
    return [...this._projectArray];
  }

  static getCurrentProject() {
    return this._currentProject;
  }

  static saveData() {
    localStorage.setItem("projectArray", JSON.stringify(this._projectArray));
    localStorage.setItem(
      "currentProject",
      JSON.stringify(this._currentProject),
    );
  }

  static retrieveData() {
    const savedProjects = localStorage.getItem("projectArray");
    const savedCurrentProj = localStorage.getItem("currentProject");
    if (!savedProjects) {
      this._projectArray = [];
      return;
    }

    if (!savedCurrentProj) {
      this._currentProject = "";
      return;
    }

    let parsedProjects;
    try {
      parsedProjects = JSON.parse(savedProjects);
    } catch {
      this._projectArray = [];
      return;
    }
    
    let parsedCurrentProj;
    try {
      parsedCurrentProj = JSON.parse(savedCurrentProj);
    } catch {
      this._currentProject = "";
      return;
    }
    
    // retrieve lost project objects' methods via hydration
    this._projectArray = parsedProjects.map((rawProj) => {

      const project = createProject(rawProj.title);
      project.id = rawProj.id ?? project.id;
      project._todoList = rawProj._todoList;

      return project;
    });
    
    // Hydrate current project
    const project = createProject(parsedCurrentProj.title);

    project.id = parsedCurrentProj.id ?? project.id;
    project._todoList = parsedCurrentProj._todoList;

    this._currentProject = project;
  }
}
