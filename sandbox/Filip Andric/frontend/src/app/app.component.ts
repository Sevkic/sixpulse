import { Component } from '@angular/core';
import { Product } from './models/product';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'shop';
  products: Product[] = [];
  name?: string;
  price?: number;
  id?: number;

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  add() {
    if (this.id == null) {
      this.productService.addProduct(this.name, this.price).subscribe(data => { this.productService.getProducts().subscribe(p => this.products = p) })
    }
    else {
      this.productService.updateProduct(this.id, this.name, this.price).subscribe(data => { this.productService.getProducts().subscribe(p => this.products = p) });
    }
  }

  delete(id: any) {
    this.productService.deleteProduct(id).subscribe(data => { this.productService.getProducts().subscribe(p => this.products = p) });
  }

  update(p: any) {
    this.name = p.name;
    this.price = p.price;
    this.id = p.id;
  }
}
