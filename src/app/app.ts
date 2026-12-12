import { Component, signal,computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mamager } from './mamager/mamager';
import { Secratery } from './secratery/secratery';
import { NgIf } from '@angular/common';

@Component({
  imports: [RouterOutlet, Mamager, Secratery,NgIf],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  
})

export class App {
 protected readonly idNumber = signal('');

  protected readonly isTermsApproved = signal(false);

protected readonly isFormValid = computed(() => this.isTermsApproved());
  protected onIdNumberChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.idNumber.set(input.value);
  }

  protected onApprovalChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.isTermsApproved.set(checkbox.checked);
  }

   permission: string = '';
getPermission():Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
       let userType = Math.random() > 0.5 ? 'mamager' : 'secratery';
       resolve(userType);
      }, 3000);
    });
  }
    ngOnInit() {
    this.getPermission().then(
      (result) => {
        this.permission = result;
      }
    )
  }


}
