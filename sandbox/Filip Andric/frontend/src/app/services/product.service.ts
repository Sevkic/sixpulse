import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  public getProducts() {
    return this.http.get<any>("https://localhost:7039/product");
  }

  public addProduct(name: any, price: any) {
    return this.http.post("https://localhost:7039/product", { "name": name, "price": price });
  }

  public deleteProduct(id: any) {
    return this.http.delete("https://localhost:7039/product/" + id);
  }

  public updateProduct(id: any, name: any, price: any) {
    return this.http.put("https://localhost:7039/product", { "id": id, "name": name, "price": price });
  }

}
