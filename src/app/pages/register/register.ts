import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { RegisterUser } from '../../models/register-user';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  loading = false;
  error = '';

  form: RegisterUser = {
    email: '',
    username: '',
    password: '',
    name: {
      firstname: '',
      lastname: '',
    },
    address: {
      city: '',
      street: '',
      number: 1,
      zipcode: '',
      geolocation: {
        lat: '0',
        long: '0',
      },
    },
    phone: '',
  };

  constructor(
    private readonly auth: Auth,
    private readonly router: Router,
  ) {}

  submit(): void {
    this.error = '';
    this.loading = true;

    this.auth.register(this.form).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/minha-conta');
      },
      error: () => {
        this.error = 'Não foi possível criar a conta. Confira os dados e tente novamente.';
        this.loading = false;
      },
    });
  }
}
