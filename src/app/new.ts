import { Service } from '@angular/core';
export enum lounguege {
  english = 'english',
  hebrew = 'hebrew',
}
@Service()
export class New {
 lounguege:lounguege | undefined 
   endRecive:Date | undefined 
}
