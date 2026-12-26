import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Timer} from './components/timer/timer';

@Component({
  imports: [RouterOutlet, Timer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('untitled');
}
