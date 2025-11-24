import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-item',
  template: `
    <span [style.textDecoration]="todo.completed ? 'line-through' : 'none'">{{todo.title}}</span>
    <button (click)="toggle()">Toggle</button>
    <button (click)="remove()">Delete</button>
  `
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() removed = new EventEmitter<number>();
  @Output() toggled = new EventEmitter<Todo>();
  toggle(){ this.todo.completed = !this.todo.completed; this.toggled.emit(this.todo); }
  remove(){ this.removed.emit(this.todo.id); }
}
