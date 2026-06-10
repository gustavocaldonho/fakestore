import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { User } from '../../models/user';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  user: User | null = null;

  constructor(
    private readonly auth: Auth,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();

    if (!this.user) {
      this.router.navigateByUrl('/login');
    }
  }
}
