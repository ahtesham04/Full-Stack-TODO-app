import { Component, OnInit } from '@angular/core';
import { Todo, TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  template: `
    <div>
      <input [(ngModel)]="title" placeholder="New todo" />
      <button (click)="add()">Add</button>
      <ul>
        <li *ngFor="let t of todos">
          <app-todo-item [todo]="t" (removed)="remove($event)" (toggled)="toggle($event)"></app-todo-item>
        </li>
      </ul>
    </div>
  `
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  title = '';
  constructor(private svc: TodoService) {}
  ngOnInit() { this.load(); }
  load() { this.svc.list().subscribe(t => this.todos = t); }
  add() { if(!this.title.trim()) return; this.svc.create({title:this.title,completed:false}).subscribe(()=>{this.title='';this.load();}); }
  remove(id: number) { this.svc.delete(id).subscribe(()=>this.load()); }
  toggle(t: Todo) { this.svc.update(t.id!, t).subscribe(()=>this.load()); }
}
