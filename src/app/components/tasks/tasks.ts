import { NgFor, NgIf } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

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
  imports: [NgIf, FormsModule, NgFor],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  isModalOpen = false;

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
      console.log(this.newTask);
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
