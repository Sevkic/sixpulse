import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class MagacinService {

  baseUrl = "https://localhost:7194/api/Item"

  constructor(private http: HttpClient) { }

  //get all items
  getAllItems():Observable<Item[]>{
    return this.http.get<Item[]>(this.baseUrl);
  }

  addItem(item:Item): Observable<Item>{
    item.id='0';
    return this.http.post<Item>(this.baseUrl,item);
  }

  deleteItem(id:string):Observable<Item>
  {
    return this.http.delete<Item>(this.baseUrl + '?Id=' + id);
  }

  updateItem(item: Item): Observable<Item>
  {
    return this.http.put<Item>(this.baseUrl + '?Id=' + item.id,item);
  }

}
