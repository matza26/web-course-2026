import { Component } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Filter, Todo, TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgForOf, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  text = '';
  error = '';
  filter: Filter = 'all';

  constructor(private todoService: TodoService) {}

  get filters() {
    return this.todoService.filters;
  }

  get todos(): Todo[] {
    return this.todoService.getFiltered(this.filter);
  }

  get stats() {
    return this.todoService.getStats();
  }

  add(): void {
    if (!this.todoService.add(this.text)) {
      this.error = 'Введите текст задачи';
      return;
    }
    this.text = '';
    this.error = '';
  }

  toggle(id: number): void {
    this.todoService.toggle(id);
  }

  remove(id: number): void {
    this.todoService.remove(id);
  }

  setFilter(filter: Filter): void {
    this.filter = filter;
  }

  trackById(index: number, todo: Todo): number {
    return todo.id;
  }
}
