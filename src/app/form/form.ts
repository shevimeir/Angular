import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, NgIf, NgStyle],
  selector: 'app-form',
  styleUrl: './form.css',
  templateUrl: './form.html',
})
export class Form {
   newform = new FormGroup({
    date: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
    }),
    name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
    }),
    adress: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
    }),
    city: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
    }),
    reason: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
    }),
    phone: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(10)],
    }),
    number: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(10)
          
        ],
    }),
    description: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
    }),
  });

  newformfunction() {
    if(this.newform.get('reason')?.value === 'התקנת מוצר חדש') {
      {this.newform.get('number')?.setValidators([Validators.required, Validators.minLength(3)]);
      this.newform.get('description')?.setValidators([Validators.minLength(3)]);}
      }}
  
  IsInvalid(control: AbstractControl | null): boolean {
  return !!control && control.invalid && control.touched;
}
    }
