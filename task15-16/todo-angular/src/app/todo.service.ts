import { Injectable } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export type Filter = 'all' | 'active' | 'completed';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [];
  private nextId = 1;

  readonly filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Завершённые' },
  ];

  add(text: string): boolean {
    const trimmed = text.trim();
    if (!trimmed) {
      return false;
    }
    this.todos = [...this.todos, { id: this.nextId++, text: trimmed, completed: false }];
    return true;
  }

  toggle(id: number): void {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
  }

  remove(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  getFiltered(filter: Filter): Todo[] {
    if (filter === 'active') {
      return this.todos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return this.todos.filter((todo) => todo.completed);
    }
    return this.todos;
  }

  getStats(): { total: number; active: number; completed: number } {
    const completed = this.todos.filter((todo) => todo.completed).length;
    return { total: this.todos.length, active: this.todos.length - completed, completed };
  }
}
