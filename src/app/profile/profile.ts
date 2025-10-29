import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  name='Almaz';
  age=22;
  email='almi@gmail.com';
  imgUrl='https://placehold.co/150'
  altText= 'Profile pic'

  showEmail(){
    alert(`Email: ${this.email}`);
  }
}
