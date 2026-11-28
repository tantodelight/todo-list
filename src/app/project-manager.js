import { createProject } from "./project.js";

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
    const targetId = this._currentProject.id;

    this._projectArray = this._projectArray.filter(
      (proj) => proj.id !== targetId,
    );
    this._currentProject = "";
  }
  
  static getProjects() {
    return [...this._projectArray];
  }

  static getCurrentProject() {
    return this._currentProject;
  }
  
  static saveData() {
    localStorage.setItem("projectArray", JSON.stringify(this._projectArray));
    localStorage.setItem("currentProject", JSON.stringify(this._currentProject));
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
    
    // hydrate saved string projects
    const strProj = JSON.parse(savedProjects);
    this._projectArray = strProj;
    
    //this._projectArray = strProj.map((proj) => createProject(proj.title));
    
    this._currentProject = this.fromJSON(JSON.parse(savedCurrentProj));
  }
  
  // helper hydration function
  static fromJSON(strData) {
    return createProject(strData);
  }
  
  // helper dev function
  static clearData() {
    localStorage.clear();
  }
}
