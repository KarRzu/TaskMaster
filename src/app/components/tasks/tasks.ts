import { NgFor, NgIf } from '@angular/common';
import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Todos, TodoType } from '../../services/todos';
import { catchError } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';

export type TaskType = {
  id: string;
  completed: boolean;
  title: string;
  dueDate: string;
  priority: string;
};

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

  ngOnInit(): void {
    this.todoServices
      .getTodosFromApi()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((todos) => {
        this.todoItems.set(todos);
      });
  }

  toDoList: TaskType[] = [];
  newTask: TaskType = {
    title: '',
    dueDate: '',
    priority: 'normal',
    id: '',
    completed: false,
  };

  addTask(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.saveTask();
      form.resetForm();
    }
  }

  saveTask(): void {
    if (this.newTask.title.trim() !== '') {
      this.toDoList.push({ ...this.newTask });
      this.newTask = {
        id: ' ',
        title: '',
        dueDate: '',
        priority: 'normal',
        completed: false,
      };
    }
    this.closeModal();
  }

  toogleCompleted(id: number): void {
    this.toDoList[id].completed = !this.toDoList[id].completed;
  }
}
