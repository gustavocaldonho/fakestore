import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, switchMap, tap, timeout } from 'rxjs';

import { RegisterUser } from '../models/register-user';
import { User } from '../models/user';
import { Fakestore } from './fakestore';

interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly apiUrl = 'https://fakestoreapi.com';
  private readonly tokenKey = 'fakestore_token';
  private readonly userKey = 'fakestore_user';
  private readonly registeredUsersKey = 'fakestore_registered_users';

  constructor(
    private readonly http: HttpClient,
    private readonly fakestore: Fakestore,
  ) {}

  login(username: string, password: string): Observable<User> {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/auth/login`, { username, password })
      .pipe(
        timeout(5000),
        tap((response) => localStorage.setItem(this.tokenKey, response.token)),
        switchMap(() => this.fakestore.getUsers()),
        map((users) => {
          const user = users.find((item) => item.username === username);

          if (!user) {
            throw new Error('Usuário autenticado, mas não encontrado na lista da API.');
          }

          return user;
        }),
        tap((user) => localStorage.setItem(this.userKey, JSON.stringify(user))),
      );
  }

  register(data: RegisterUser): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, data).pipe(
      map((createdUser) => ({
        ...data,
        ...createdUser,
        id: createdUser.id ?? Date.now(),
      })),
      tap((user) => {
        this.saveRegisteredUsername(user.username);
        localStorage.setItem(this.tokenKey, `registered-user-${user.id}`);
        localStorage.setItem(this.userKey, JSON.stringify(user));
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  isLoggedIn(): boolean {
    return Boolean(localStorage.getItem(this.tokenKey));
  }

  getCurrentUser(): User | null {
    const savedUser = localStorage.getItem(this.userKey);
    return savedUser ? (JSON.parse(savedUser) as User) : null;
  }

  wasRegisteredLocally(username: string): boolean {
    return this.getRegisteredUsernames().includes(username.trim().toLowerCase());
  }

  private saveRegisteredUsername(username: string): void {
    const usernames = new Set(this.getRegisteredUsernames());
    usernames.add(username.trim().toLowerCase());
    localStorage.setItem(this.registeredUsersKey, JSON.stringify([...usernames]));
  }

  private getRegisteredUsernames(): string[] {
    const savedUsernames = localStorage.getItem(this.registeredUsersKey);
    return savedUsernames ? (JSON.parse(savedUsernames) as string[]) : [];
  }
}
