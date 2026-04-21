import { Component } from '@angular/core';
import { Istd } from './shared/models/student';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'I love angular';
  skills:Array<string> =["HTML","CSS","TS","JS","ANGULAR","BOOTSTRAP","SCSS"]
 hobbies:Array<string>=["cricket","hockey","chess","carom","cooking"]

 stdArr :Array<Istd>=[
  {
    fname:"jhon",
    lname:"doe",
    email:"jd@gmail.com",
    contact:1234567890,
    stdId:'123'
  },
   {
    fname:"jhon1",
    lname:"doe1",
    email:"jd1@gmail.com",
    contact:1234567891,
    stdId:'1231'
  }
 ]





}
