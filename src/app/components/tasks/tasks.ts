import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tasks',
  imports: [NgIf],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  isModalOpen = false;

  addTask(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }
}
