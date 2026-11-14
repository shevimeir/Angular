import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  timerSeconds: number = 0;
  @Output() onStopTimer = new EventEmitter<number>();

  private intervalId: any = null;

  startTimer() {
    if (!this.intervalId) {
      this.intervalId = setInterval(() => {
        this.timerSeconds++;
      }, 1000);
    }
  }

  stopTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.onStopTimer.emit(this.timerSeconds);
      this.timerSeconds = 0; 
    }
  }
}