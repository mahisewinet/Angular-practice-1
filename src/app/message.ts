import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Message {
  message= '';

  setMessage(newMsg: string){
    this.message = newMsg;
  }

  getMessage(){
    return this.message;
  }
}
