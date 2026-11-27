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
}
