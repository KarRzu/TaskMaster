import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type TodoType = {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
};

@Injectable({
  providedIn: 'root',
})
export class Todos {
  http = inject(HttpClient);

  getTodosFromApi() {
    const url = 'https://jsonplaceholder.typicode.com/todos';
    return this.http.get<Array<TodoType>>(url);
  }
}
