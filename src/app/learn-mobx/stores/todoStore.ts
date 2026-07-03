import { makeAutoObservable } from "mobx";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

class TodoStore {
  todos: Todo[] = [];
  private nextId = 1;

  constructor() {
    makeAutoObservable(this);
  }

  addTodo(text: string) {
    this.todos.push({
      id: this.nextId++,
      text,
      completed: false,
    });
  }

  toggleTodo(id: number) {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  removeTodo(id: number) {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  get completedCount() {
    return this.todos.filter((t) => t.completed).length;
  }

  get pendingCount() {
    return this.todos.filter((t) => !t.completed).length;
  }

  get totalCount() {
    return this.todos.length;
  }
}

export const todoStore = new TodoStore();
