import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { RouterOutlet } from '@angular/router';
import { Tasks } from '../tasks/tasks';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Header, RouterOutlet, Tasks],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
