import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model'; // Certifique-se de que este arquivo existe

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Usamos o inject() que é o padrão mais moderno do Angular 17+ 
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:3000/users';

  // Ajustado para aceitar um termo de busca opcional (Requisito 4.1 do PDF)
  getUsers(query: string = ''): Observable<User[]> {
    // O JSON Server usa o parâmetro 'q' para busca global 
    const url = query ? `${this.API_URL}?q=${query}` : this.API_URL;
    return this.http.get<User[]>(url);
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.API_URL, user);
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.API_URL}/${user.id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}