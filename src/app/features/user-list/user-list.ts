import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UserService } from '../../core/services/user';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatTableModule, 
    MatInputModule, 
    MatFormFieldModule
  ],
  // Coloquei o HTML aqui diretamente para não dar erro de ficheiro inexistente
  template: `
    <div style="padding: 20px;">
      <h2>Usuários Cadastrados</h2>
      
      <mat-form-field appearance="outline" style="width: 100%;">
        <mat-label>Pesquisar usuários por nome...</mat-label>
        <input matInput [formControl]="searchControl" placeholder="Ex: Giana">
      </mat-form-field>

      <table mat-table [dataSource]="users" class="mat-elevation-z8" style="width: 100%;">
        <ng-container matColumnDef="nome">
          <th mat-header-cell *matHeaderCellDef> Nome </th>
          <td mat-cell *matCellDef="let user"> {{user.nome}} </td>
        </ng-container>

        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef> E-mail </th>
          <td mat-cell *matCellDef="let user"> {{user.email}} </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);
  
  users: any[] = [];
  displayedColumns: string[] = ['nome', 'email'];
  searchControl = new FormControl('');

  ngOnInit() {
    this.loadUsers();

    // Lógica de busca com debounce (Requisito 4.1 do seu PDF)
    this.searchControl.valueChanges.pipe(
      debounceTime(300), // Aguarda 300ms
      distinctUntilChanged(),
      switchMap(value => this.userService.getUsers(value || ''))
    ).subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error('Erro na busca:', err)
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => this.users = data);
  }
}