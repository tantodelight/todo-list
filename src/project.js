export class Project {
  #todoList = [];

  constructor(title) {
    this.title = title;
    this.id = "proj_" + Math.random().toString(36).substring(2, 9);
  }

  addTodo(todoItem) {
    this.#todoList.push(todoItem);
  }

  getTodoList() {
    return [...this.#todoList];
  }

  deleteTodo(id) {
    this.#todoList = this.#todoList.filter((todo) => todo.id !== id);
  }
}

export function createProject(title) {
  return new Project(title);
}
