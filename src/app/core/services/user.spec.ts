import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // URL do seu JSON Server
  private readonly API_URL = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // Listar todos os usuários
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.API_URL);
  }

  // Criar novo usuário
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.API_URL, user);
  }

  // Atualizar usuário existente
  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.API_URL}/${user.id}`, user);
  }

  // Deletar usuário
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}