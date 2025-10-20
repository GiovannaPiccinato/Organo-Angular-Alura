import { Component, input } from '@angular/core';
import { Livro } from '../livro/livro';
import { livros } from '../../mock-livros';
import { GeneroLiterarioInterface } from '../livro/livro.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-genero-literario',
  imports: [Livro, CommonModule],
  templateUrl: './genero-literario.html',
  styleUrls: ['./genero-literario.css'],
  standalone: true
})

export class GeneroLiterario {
  genero = input.required<GeneroLiterarioInterface>();
}
