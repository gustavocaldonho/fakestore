import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, startWith, timeout } from 'rxjs';

import { Product } from '../models/product';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class Fakestore {
  private readonly apiUrl = 'https://fakestoreapi.com';
  private readonly fallbackProducts: Product[] = [
    {
      id: 1,
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 109.95,
      description:
        'Mochila resistente para uso diário, caminhadas e transporte de notebook em compartimento acolchoado.',
      category: "men's clothing",
      image: '/products/1.png',
      rating: { rate: 3.9, count: 120 },
    },
    {
      id: 2,
      title: 'Mens Casual Premium Slim Fit T-Shirts ',
      price: 22.3,
      description:
        'Camiseta masculina slim fit com tecido leve, macio e confortável para o dia a dia.',
      category: "men's clothing",
      image: '/products/2.png',
      rating: { rate: 4.1, count: 259 },
    },
    {
      id: 3,
      title: 'Mens Cotton Jacket',
      price: 55.99,
      description:
        'Jaqueta masculina de algodão, indicada para trabalho, viagens e atividades ao ar livre.',
      category: "men's clothing",
      image: '/products/3.png',
      rating: { rate: 4.7, count: 500 },
    },
    {
      id: 4,
      title: 'Mens Casual Slim Fit',
      price: 15.99,
      description:
        'Camisa casual slim fit. A cor pode variar levemente entre a tela e o produto real.',
      category: "men's clothing",
      image: '/products/4.png',
      rating: { rate: 2.1, count: 430 },
    },
    {
      id: 5,
      title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      price: 695,
      description:
        'Pulseira feminina com acabamento elegante, inspirada no dragão mítico da coleção Legends.',
      category: 'jewelery',
      image: '/products/5.png',
      rating: { rate: 4.6, count: 400 },
    },
    {
      id: 6,
      title: 'Solid Gold Petite Micropave ',
      price: 168,
      description:
        'Joia delicada com acabamento elegante, ideal para composições sofisticadas.',
      category: 'jewelery',
      image: '/products/6.png',
      rating: { rate: 3.9, count: 70 },
    },
    {
      id: 7,
      title: 'White Gold Plated Princess',
      price: 9.99,
      description:
        'Anel clássico banhado a ouro branco, indicado para presente, compromisso ou ocasiões especiais.',
      category: 'jewelery',
      image: '/products/7.png',
      rating: { rate: 3, count: 400 },
    },
    {
      id: 8,
      title: 'Pierced Owl Rose Gold Plated Stainless Steel Double',
      price: 10.99,
      description:
        'Brincos em aço inoxidável com banho rosé e acabamento moderno.',
      category: 'jewelery',
      image: '/products/8.png',
      rating: { rate: 1.9, count: 100 },
    },
    {
      id: 9,
      title: 'WD 2TB Elements Portable External Hard Drive - USB 3.0 ',
      price: 64,
      description:
        'HD externo portátil com conexão USB 3.0, ideal para backup e transferência rápida de arquivos.',
      category: 'electronics',
      image: '/products/9.png',
      rating: { rate: 3.3, count: 203 },
    },
    {
      id: 10,
      title: 'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s',
      price: 109,
      description:
        'SSD interno para melhorar inicialização, desligamento e resposta de aplicativos.',
      category: 'electronics',
      image: '/products/10.png',
      rating: { rate: 2.9, count: 470 },
    },
    {
      id: 11,
      title: 'Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5',
      price: 109,
      description:
        'SSD com memória 3D NAND, bom desempenho, design fino e suporte a recursos de confiabilidade.',
      category: 'electronics',
      image: '/products/11.png',
      rating: { rate: 4.8, count: 319 },
    },
    {
      id: 12,
      title: 'WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive',
      price: 114,
      description:
        'HD portátil de alta capacidade para expandir o armazenamento de jogos.',
      category: 'electronics',
      image: '/products/12.png',
      rating: { rate: 4.8, count: 400 },
    },
    {
      id: 13,
      title: 'Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin',
      price: 599,
      description:
        'Monitor Full HD de 21,5 polegadas com painel IPS, bordas finas e visual moderno.',
      category: 'electronics',
      image: '/products/13.png',
      rating: { rate: 2.9, count: 250 },
    },
    {
      id: 14,
      title: 'Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor',
      price: 999.99,
      description:
        'Monitor gamer curvo super ultrawide de 49 polegadas, com tecnologia QLED e alta taxa de atualização.',
      category: 'electronics',
      image: '/products/14.png',
      rating: { rate: 2.2, count: 140 },
    },
    {
      id: 15,
      title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
      price: 56.99,
      description:
        'Jaqueta feminina de inverno 3 em 1, com capuz, forro quente e bolsos com zíper.',
      category: "women's clothing",
      image: '/products/15.png',
      rating: { rate: 2.6, count: 235 },
    },
    {
      id: 16,
      title: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
      price: 29.95,
      description:
        'Jaqueta feminina estilo biker em couro sintético, com capuz removível e bolsos frontais.',
      category: "women's clothing",
      image: '/products/16.png',
      rating: { rate: 2.9, count: 340 },
    },
    {
      id: 17,
      title: 'Rain Jacket Women Windbreaker Striped Climbing Raincoats',
      price: 39.99,
      description:
        'Jaqueta feminina leve para chuva, com capuz, ajuste na cintura e bolsos laterais.',
      category: "women's clothing",
      image: '/products/17.png',
      rating: { rate: 3.8, count: 679 },
    },
    {
      id: 18,
      title: "MBJ Women's Solid Short Sleeve Boat Neck V ",
      price: 9.85,
      description:
        'Blusa feminina de manga curta com tecido leve, elástico e confortável.',
      category: "women's clothing",
      image: '/products/18.png',
      rating: { rate: 4.7, count: 130 },
    },
    {
      id: 19,
      title: "Opna Women's Short Sleeve Moisture",
      price: 7.95,
      description:
        'Camiseta feminina leve e respirável, com tecido que ajuda a afastar a umidade.',
      category: "women's clothing",
      image: '/products/19.png',
      rating: { rate: 4.5, count: 146 },
    },
    {
      id: 20,
      title: 'DANVOUY Womens T Shirt Casual Cotton Short',
      price: 12.99,
      description:
        'Camiseta feminina casual de algodão, com manga curta, estampa e tecido macio.',
      category: "women's clothing",
      image: '/products/20.png',
      rating: { rate: 3.6, count: 145 },
    },
  ];

  private readonly fallbackUsers: User[] = [
    {
      id: 1,
      email: 'johndoe@email.com',
      username: 'johnd',
      password: 'm38rmF$',
      name: { firstname: 'john', lastname: 'doe' },
      address: {
        city: 'kilcoole',
        street: 'new road',
        number: 7682,
        zipcode: '12926-3874',
        geolocation: { lat: '-37.3159', long: '81.1496' },
      },
      phone: '1-570-236-7033',
    },
    {
      id: 2,
      email: 'mor_2314@email.com',
      username: 'mor_2314',
      password: '83r5^_',
      name: { firstname: 'david', lastname: 'morrison' },
      address: {
        city: 'san antonio',
        street: 'Lovers Ln',
        number: 7267,
        zipcode: '12926-3874',
        geolocation: { lat: '-37.3159', long: '81.1496' },
      },
      phone: '1-570-236-7033',
    },
  ];

  constructor(private readonly http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`).pipe(
      startWith(this.fallbackProducts),
      map((products) => this.withLocalProductImages(products)),
      timeout(8000),
      catchError(() => of(this.fallbackProducts)),
    );
  }

  getProductById(id: number): Observable<Product> {
    const fallbackProduct = this.fallbackProducts.find((item) => item.id === id);

    return this.http.get<Product>(`${this.apiUrl}/products/${id}`).pipe(
      startWith(fallbackProduct ?? this.fallbackProducts[0]),
      map((product) => this.withLocalProductImage(product)),
      timeout(8000),
      catchError(() => {
        return of(fallbackProduct ?? this.fallbackProducts[0]);
      }),
    );
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`).pipe(
      timeout(8000),
      catchError(() => of(this.fallbackUsers)),
    );
  }

  private withLocalProductImages(products: Product[]): Product[] {
    return products.map((product) => this.withLocalProductImage(product));
  }

  private withLocalProductImage(product: Product): Product {
    return {
      ...product,
      image: `/products/${product.id}.png`,
    };
  }
}
