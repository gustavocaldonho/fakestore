import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product';
import { Fakestore } from '../../services/fakestore';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, NgClass, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory = 'todos';
  loading = true;
  error = '';

  constructor(private readonly fakestore: Fakestore) {}

  ngOnInit(): void {
    this.fakestore.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
        this.categories = [...new Set(products.map((product) => product.category))];
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar os produtos.';
        this.loading = false;
      },
    });
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts =
      category === 'todos'
        ? this.products
        : this.products.filter((product) => product.category === category);
  }

  categoryLabel(category: string): string {
    const labels: Record<string, string> = {
      "men's clothing": 'Moda masculina',
      "women's clothing": 'Moda feminina',
      jewelery: 'Joias',
      electronics: 'Eletrônicos',
    };

    return labels[category] ?? category;
  }
}
