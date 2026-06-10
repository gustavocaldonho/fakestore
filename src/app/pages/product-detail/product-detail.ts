import { CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Product } from '../../models/product';
import { Fakestore } from '../../services/fakestore';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product: Product | null = null;
  loading = true;
  error = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly fakestore: Fakestore,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.error = 'Produto inválido.';
      this.loading = false;
      return;
    }

    this.fakestore.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar este produto.';
        this.loading = false;
      },
    });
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
