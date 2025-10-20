export interface LivroInterface {
  titulo: string;
  autoria: string;
  favorito: boolean;
  genero: GeneroLiterarioInterface;
  imagem: string;
}

export interface GeneroLiterarioInterface {
  id: string;
  value: string;
  livros: LivroInterface[];
}
