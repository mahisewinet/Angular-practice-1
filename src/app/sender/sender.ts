import { Component } from '@angular/core';
import { Message } from '../message';

@Component({
  selector: 'app-sender',
  imports: [],
  templateUrl: './sender.html',
  styleUrl: './sender.css',
})
export class Sender {
  constructor(private messageService: Message){}

  sendMessage(msg:string){
    this.messageService.setMessage(msg);
  }
}
