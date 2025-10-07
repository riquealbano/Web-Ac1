import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produtos-pagina',
  standalone: false,
  templateUrl: './produtos-pagina.html',
  styleUrl: './produtos-pagina.css'
})
export class ProdutosPagina {
  nome: string = '';
  produtos = [
    { id: 1, nome: 'aaaaaaaaaa', preco: 100, descricao: 'Descrição do Produto A', emEstoque: true },
    { id: 2, nome: 'bbbbbbbbb', preco: 150, descricao: 'Descrição do Produto B', emEstoque: false },
    { id: 3, nome: 'cccccccc', preco: 200, descricao: 'Descrição do Produto C', emEstoque: true },
  ];
  constructor(private router: Router) {}

  detalhes(id: number): void {
    this.router.navigate(['/produto-sobre', id]);
  }
}
