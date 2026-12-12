import { Component, signal,computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mamager } from './mamager/mamager';
import { Secratery } from './secratery/secratery';

@Component({
  imports: [RouterOutlet, Mamager, Secratery],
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

  protected readonly permission = signal('');

  getPermission(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userType = Math.random() > 0.5 ? 'mamager' : 'secratery';
        resolve(userType);
      }, 3000);
    });
  }

  ngOnInit() {
    this.getPermission().then((result) => {
      this.permission.set(result);
    });
  }


}
