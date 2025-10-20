import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LivroInterface } from './livro.interface';

@Component({
  selector: 'app-livro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livro.html',
  styleUrls: ['./livro.css']
})
export class Livro {
  livro = input.required<LivroInterface>();

  alternarFavorito(): void {
    this.livro().favorito = !this.livro().favorito;
  }
}
