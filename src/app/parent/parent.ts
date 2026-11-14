import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  imports: [Child],
  selector: 'app-parent',
  styleUrl: './parent.css',
  templateUrl: './parent.html',
})
export class Parent {
  currentSeconds: number = 0;
  totalElapsedSeconds: number | null = null;

  handleTimerStop(finalSeconds: number) {
    this.totalElapsedSeconds = this.totalElapsedSeconds === null ? finalSeconds : this.totalElapsedSeconds + finalSeconds;
  }
}

