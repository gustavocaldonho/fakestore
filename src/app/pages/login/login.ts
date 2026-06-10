import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = 'mor_2314';
  password = '83r5^_';
  loading = false;
  error = '';
  readonly simulatedAccountMessage =
    'Não conseguimos encontrar esse usuário. Se você acabou de criar uma conta, fique tranquilo: a Fake Store API simula o cadastro, mas não salva novos usuários para fazer login depois. Para entrar novamente, use um usuário que já existe na API.';

  constructor(
    private readonly auth: Auth,
    private readonly router: Router,
  ) {}

  submit(): void {
    this.error = '';
    this.loading = true;

    if (this.auth.wasRegisteredLocally(this.username)) {
      this.error = this.simulatedAccountMessage;
      this.loading = false;
      return;
    }

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/minha-conta');
      },
      error: () => {
        this.error = this.simulatedAccountMessage;
        this.loading = false;
      },
    });
  }
}
