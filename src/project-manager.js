export class ProjectManager {
  static #projectArray = [];
  static #currentProject = "";

  static addProject(project) {
    this.#projectArray.push(project);
  }

  static updateCurrentProject(id) {
    this.#currentProject =
      this.#projectArray.find((proj) => proj.id === id) || "";
  }

  // Deletes the project matching the current project's id
  static deleteProject() {
    const targetId =
      typeof this.#currentProject === "object"
        ? this.#currentProject.id
        : this.#currentProject;

    this.#projectArray = this.#projectArray.filter(
      (proj) => proj.id !== targetId,
    );
    this.#currentProject = "";
  }
  static getProjectArray() {
    return [...this.#projectArray];
  }

  static getCurrentProject() {
    return this.#currentProject;
  }
}
