import { ProjectManager } from "./project-manager.js";
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

// Add default welcome project
export function loadStarterData() {
  const projects = ProjectManager.getProjects();
  if (projects.length === 0) {
    const defaultProject = createProject("Welcome to Todo List App");

    defaultProject.addTodo(
      createTodo(
        "Explore the interface",
        "Check out a sample task and see how things render.",
        "Nov 13, 2026",
        "Medium",
      ),
    );
    defaultProject.addTodo(
      createTodo(
        "Create your first real project",
        "Set up a custom project for your actual tasks.",
        "Nov 15, 2026",
        "High",
      ),
    );

    ProjectManager.addProject(defaultProject);
    ProjectManager.updateCurrentProject(defaultProject.id);
  }
}
