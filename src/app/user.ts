import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class User {
  users = ['Sosi', 'Abigu', 'John'];

  getUsers(){
    return this.users;
  }
}
