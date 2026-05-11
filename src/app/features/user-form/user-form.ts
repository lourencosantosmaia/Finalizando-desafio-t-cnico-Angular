import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card'; 
import { UserService } from '../../core/services/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatInputModule, 
    MatButtonModule, 
    MatFormFieldModule,
    MatCardModule 
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss'
})
export class UserFormComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  userForm = this.fb.group({
    nome: ['', [Validators.required]],
    email: ['', [Validators.required]],
    cpf: ['', [Validators.required]],
    telefone: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.userForm.valid) {
      this.userService.createUser(this.userForm.value as any).subscribe({
        next: () => {
          alert('Usuário cadastrado com sucesso!');
          this.userForm.reset();
          window.location.reload(); 
        },
        error: (err) => console.error('Erro ao salvar:', err)
      });
    }
  }
}