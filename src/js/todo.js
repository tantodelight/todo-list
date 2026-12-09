class Todo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.id = "todo_" + Math.random().toString(36).substring(2, 9);
    this.completed = false;
  }
}

export function createTodo(title, description, dueDate, priority) {
  return new Todo(title, description, dueDate, priority);
}
