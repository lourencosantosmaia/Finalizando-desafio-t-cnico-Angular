export interface User {
  id?: number;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  tipoTelefone: 'CELULAR' | 'FIXO';
}

// src/app/core/models/user.model.ts

export interface User {
  id?: number;              // Opcional: o JSON Server gera o ID automaticamente
  nome: string;             // Obrigatório
  email: string;            // Obrigatório
  cpf: string;              // Obrigatório
  telefone: string;         // Obrigatório
  tipoTelefone: 'CELULAR' | 'FIXO'; // Tipo específico conforme o protótipo
}

// src/app/core/models/user.model.ts

export interface User {
  id?: number;              // Opcional: o JSON Server gera o ID automaticamente
  nome: string;             // Obrigatório
  email: string;            // Obrigatório
  cpf: string;              // Obrigatório
  telefone: string;         // Obrigatório
  tipoTelefone: 'CELULAR' | 'FIXO'; // Tipo específico conforme o protótipo
}

export interface User {
  id?: number;              // Opcional: gerado pelo JSON Server
  nome: string;             // Obrigatório
  email: string;            // Obrigatório
  cpf: string;              // Obrigatório
  telefone: string;         // Obrigatório
  tipoTelefone: 'CELULAR' | 'FIXO'; // Tipo conforme o protótipo
}