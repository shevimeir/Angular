import { Component } from '@angular/core';
import { Child } from '../child/child';

 export interface electricitem {
  name : string;
  company : string;
  description : string;
  price : number;
  presentoff : number;
 }
@Component({
  imports: [Child],
  selector: 'app-parent',
  styleUrl: './parent.css',
  templateUrl: './parent.html',
})
export class Parent {
    electricitem : electricitem[] = [
        { name: 'מקרר', company: 'LG', description: 'מקרר גדול עם קיבולת גבוהה', price: 3000, presentoff: 10 },
        { name: 'מכונת כביסה', company: 'Bosch', description: 'מכונת כביסה עם תכניות רבות', price: 2500, presentoff: 20 },
        { name: 'מייבש שיער', company: 'Philips', description: 'מייבש שיער עם טכנולוגיית ייבוש מהירה', price: 500, presentoff: 5 },
        { name: 'מיקרוגל', company: 'Panasonic', description: 'מיקרוגל עם פונקציות רבות לבישול מהיר', price: 800, presentoff: 12 }
      ];
}
