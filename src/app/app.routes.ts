import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Profile } from './pages/profile/profile';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: Home, title: 'FakeStore | Produtos' },
  { path: 'produto/:id', component: ProductDetail, title: 'FakeStore | Produto' },
  { path: 'login', component: Login, title: 'FakeStore | Login' },
  { path: 'cadastro', component: Register, title: 'FakeStore | Cadastro' },
  { path: 'minha-conta', component: Profile, title: 'FakeStore | Minha conta' },
  { path: '**', redirectTo: '' },
];
