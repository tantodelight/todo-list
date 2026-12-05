class Project {
  constructor(title) {
    this.title = title;
    this.id = "proj_" + Math.random().toString(36).substring(2, 9);
    this._todoList = [];
  }

  addTodo(todoItem) {
    this._todoList.push(todoItem);
  }

  getTodoList() {
    return [...this._todoList];
  }

  deleteTodo(id) {
    this._todoList = this._todoList.filter((todo) => todo.id !== id);
  }
  
  getTargetTodo(id) {
    return this._todoList.find((todo) => todo.id === id);
  }
}

export function createProject(title) {
  return new Project(title);
}
