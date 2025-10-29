import { Component } from '@angular/core';
import { Message } from '../message';

@Component({
  selector: 'app-reciver',
  imports: [],
  templateUrl: './reciver.html',
  styleUrl: './reciver.css',
})
export class Reciver {
  constructor (public messageService: Message){};

}
