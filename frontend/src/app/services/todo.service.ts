import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Todo {
  id?: number;
  title: string;
  completed: boolean;
}

@Injectable()
export class TodoService {
  private base = '/api/todos';
  constructor(private http: HttpClient) {}

  list(): Observable<Todo[]> { return this.http.get<Todo[]>(this.base); }
  create(t: Todo) { return this.http.post<Todo>(this.base, t); }
  update(id: number, t: Todo) { return this.http.put<Todo>(`${this.base}/${id}`, t); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
