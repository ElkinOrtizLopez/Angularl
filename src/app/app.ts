// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('lista-productos');
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCard } from './producto-card/producto-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ProductoCard
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  titulo = 'Lista de Productos';
  fechaActual = new Date();

  mostrarLista = true;
  nuevoProducto = '';

  productos = [
    { nombre: 'Café', precio: 8000 },
    { nombre: 'Azúcar', precio: 3500 },
    { nombre: 'Arroz', precio: 4200 },
    { nombre: 'Leche', precio: 2500 },
    { nombre: 'Panela', precio: 3200 }
  ];

  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }

  agregarProducto() {
    if (this.nuevoProducto.trim() !== '') {
      this.productos.push({
        nombre: this.nuevoProducto,
        precio: 3000
      });
      this.nuevoProducto = '';
    }
  }
}
