import { Component, OnInit } from '@angular/core';
import { GeneroLiterarioInterface, LivroInterface } from '../livro/livro.interface';
import { livros } from '../../mock-livros';
import { CommonModule } from '@angular/common';
import { GeneroLiterario } from '../genero-literario/genero-literario';

@Component({
  selector: 'app-lista-livros',
  imports: [CommonModule, GeneroLiterario],
  templateUrl: './lista-livros.html',
  styleUrls: ['./lista-livros.css'],
  standalone: true
})
export class ListaLivros implements OnInit {
  generos: GeneroLiterarioInterface[] = [];
  livrosPorGenero: Map<string, LivroInterface[]> = new Map();

  ngOnInit() {
    this.livrosPorGenero = new Map(); // Inicializa o mapa vazio

    livros.forEach((livro) => {
      // Itera sobre cada livro na lista de livros
      const generoId = livro.genero.id; // Obtém o ID do gênero do livro
      if (!this.livrosPorGenero.has(generoId)) {
        // Verifica se o gênero já foi adicionado ao mapa
        this.livrosPorGenero.set(generoId, []); // Inicializa o array se ainda não existir
      }
      this.livrosPorGenero.get(generoId)?.push(livro); // Adiciona o livro ao array do gênero correspondente
    });

    this.generos = [
      {
        id: 'romance',
        value: 'Romance',
        livros: this.livrosPorGenero.get('romance') ?? [],
      },
      {
        id: 'misterio',
        value: 'Mistério',
        livros: this.livrosPorGenero.get('misterio') ?? [],
      },
      {
        id: 'fantasia',
        value: 'Fantasia',
        livros: this.livrosPorGenero.get('fantasia') ?? [],
      },
      {
        id: 'ficcao-cientifica',
        value: 'Ficção Científica',
        livros: this.livrosPorGenero.get('ficcao-cientifica') ?? [],
      },
      {
        id: 'tecnicos',
        value: 'Técnicos',
        livros: this.livrosPorGenero.get('tecnicos') ?? [],
      },
    ];

    console.log(this.livrosPorGenero);
  }
}
