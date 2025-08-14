import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type TodoType = {
  itemId: number;
  taskName: string;
  taskDescription: string;
  dueDate: string;
  createdOn: string;
  isCompleted: boolean;
  tags: string;
  completedOn: string;
};

@Injectable({
  providedIn: 'root',
})
export class Todos {
  http = inject(HttpClient);

  getTodosFromApi() {
    const url = 'https://freeapi.miniprojectideas.com/api/JWT/GetAllTaskList';
    return this.http.get<{ data: Array<TodoType> }>(url);
  }

  createTodo(todo: TodoType) {
    const url = 'https://freeapi.miniprojectideas.com/api/JWT/CreateNewTask';
    return this.http.post(url, todo);
  }

  deleteTodo(id: number) {
    const url = 'https://freeapi.miniprojectideas.com/api/JWT/DeleteTask';
    return this.http.delete(url, { body: { itemId: id } });
  }

  updateTodo(todo: TodoType) {
    const url = 'https://freeapi.miniprojectideas.com/api/JWT/UpdateTask';
    return this.http.put(url, todo);
  }
}
