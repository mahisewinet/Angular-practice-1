import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  imports: [CommonModule],
  templateUrl: './timer.html',
  styleUrl: './timer.css',
})
export class Timer implements OnInit, OnDestroy {
  counter = 0;
  interval: any;
  isLoggedIn = true;

  ngOnInit() {
      this.interval = setInterval(()=>{
        this.counter++;
      }, 1000)
  }

  ngOnDestroy() {
      clearInterval(this.interval);
  }


}
