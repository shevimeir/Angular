import { Component, Input, input } from '@angular/core';
import type { electricitem } from '../parent/parent';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-child',
  imports: [ CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input() electricitem : electricitem[] = [];
}
