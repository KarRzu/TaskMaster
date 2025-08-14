import { NgFor, NgIf } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Todos, TodoType } from '../../services/todos';
import { catchError } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [NgIf, FormsModule, NgFor, HttpClientModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  todoServices = inject(Todos);
  todoItems = signal<Array<TodoType>>([]);

  isModalOpen = false;

  newTodo: TodoType = {
    itemId: 0,
    taskName: '',
    taskDescription: '',
    dueDate: '',
    isCompleted: false,
    createdOn: '',
    tags: '',
    completedOn: '',
  };

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.todoServices
      .getTodosFromApi()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((res: any) => {
        this.todoItems.set(res.data);
      });
  }

  addTask(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onSaveTodo(form: NgForm) {
    if (form.invalid) return;

    const todoToSend = {
      ...this.newTodo,
      tags: this.newTodo.tags || 'none',
      taskDescription: this.newTodo.taskDescription || 'No description',
      createdOn: new Date().toISOString(),
      completedOn: new Date().toISOString(),
    };

    this.todoServices.createTodo(todoToSend).subscribe((res: any) => {
      if (res.result) {
        alert('Todo created successfully!');
        this.closeModal();
        this.loadTasks();
        form.resetForm();
      } else {
        alert(res.message);
      }
    });
  }

  toogleCompleted(id: number): void {
    this.todoItems()[id].isCompleted = !this.todoItems()[id].isCompleted;
  }
}
