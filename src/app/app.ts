import { Component, OnInit } from '@angular/core';
import { Todo } from './todo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  todos: Todo[] = [];
  newTodo = '';

  ngOnInit() {
    this.loadTodos();
  }

  addTodo() {
    if (!this.newTodo.trim()) return;

    this.todos.push({
      id: Date.now(),
      text: this.newTodo,
      completed: false
    });

    this.newTodo = '';
    this.saveTodos();
  }

  toggleTodo(todo: Todo) {
    todo.completed = !todo.completed;
    this.saveTodos();
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveTodos();
  }

  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  loadTodos() {
    const data = localStorage.getItem('todos');
    if (data) {
      this.todos = JSON.parse(data);
    }
  }
}
