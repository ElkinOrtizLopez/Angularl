// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-producto-card',
//   imports: [],
//   templateUrl: './producto-card.html',
//   styleUrl: './producto-card.css',
// })
// export class ProductoCard {

// }

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'producto-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto-card.html',
  styleUrls: ['./producto-card.css']
})
export class ProductoCard {

  @Input() nombre!: string;
  @Input() precio!: number;

}
