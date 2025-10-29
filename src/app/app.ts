import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { Timer } from './timer/timer';
import { User} from './user';
import { Sender } from './sender/sender';
import { Reciver } from './reciver/reciver';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Profile, Timer, CommonModule, Sender, Reciver],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
  name = 'Mahi'
  users: string[] = [];

  constructor(private userService:User){}

  ngOnInit(){
    this.users = this.userService.getUsers();
  }
}
