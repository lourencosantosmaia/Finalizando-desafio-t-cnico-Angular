// 1. Criamos uma interface para tipagem forte, eliminando o 'any'
interface IProduto {
  id: number;
  descricao: string;
  quantidadeEstoque: number;
}

class Verdureira {
  // 2. Definimos o array com o tipo correto
  produtos: IProduto[] = [
    { id: 1, descricao: 'Maçã', quantidadeEstoque: 20 },
    { id: 2, descricao: 'Laranja', quantidadeEstoque: 10 }
  ];

  // 3. Substituímos o loop 'for' pelo método '.find()' para maior clareza
  getDescricaoProduto(produtoId: number): string | undefined {
    const produto = this.produtos.find(p => p.id === produtoId);
    return produto?.descricao;
  }

  // 4. Usamos '.some()' para verificar existência e estoque de forma performática
  hasEstoqueProduto(produtoId: number): boolean {
    return this.produtos.some(p => p.id === produtoId && p.quantidadeEstoque > 0);
  }
}

import { ChangeDetectorRef, inject } from '@angular/core';

// Dentro da classe do componente:
private cdr = inject(ChangeDetectorRef);

ngOnInit() {
  setInterval(() => {
    this.valor++;
    this.cdr.markForCheck(); // Avisa o Angular para verificar esta branch
  }, 1000);
}



this.pessoaservice.buscarPorId(pessoaId).pipe(
  // O switchMap 'achata' os observables e cancela buscas anteriores se o ID mudar
  switchMap(pessoa => 
    this.pessoaservice.buscarQuantidadeFamiliares(pessoa.id).pipe(
      map(qtd => ({ nome: pessoa.nome, familiares: qtd }))
    )
  )
).subscribe({
  next: (res) => {
    this.texto = `O nome da pessoa é ${res.nome} e ela tem ${res.familiares} familiares.`;
  }
});


import { signal, computed } from '@angular/core';

export class CarrinhoComponent {
  // Signal para a lista de itens
  items = signal<{nome: string, preco: number}[]>([]);

  // Computed para o total (atualiza automaticamente quando 'items' muda)
  total = computed(() => this.items().reduce((acc, item) => acc + item.preco, 0));

  adicionarItem(item: {nome: string, preco: number}) {
    // Atualiza o signal de forma imutável
    this.items.update(prev => [...prev, item]);
  }

  removerTudo() {
    this.items.set([]);
  }
}