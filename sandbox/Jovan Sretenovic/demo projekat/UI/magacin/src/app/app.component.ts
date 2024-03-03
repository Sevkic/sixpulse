import { Component, OnInit } from '@angular/core';
import { MagacinService } from './service/magacin.service';
import { response } from 'express';
import { Item } from './models/item.model';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'magacin';
  items: Item[] = [];
  item: Item = {
    id: '',
    name: '',
    description: '',
    number: ''

  }

  constructor(private magacinService: MagacinService){
    

  }

  ngOnInit(): void {
    this.getAllItems();
  }

  getAllItems(){
    this.magacinService.getAllItems()
    .subscribe(response =>{
      this.items = response;
    });
  }

  onSubmit(){

    if(this.item.id === '')
    {
      this.magacinService.addItem(this.item)
      .subscribe(
        response =>{
          this.getAllItems();
          this.item = {
            id:'',
            name:'',
            description: '',
            number:''
          }
        }
      );
    }
    else{
      this.updateItem(this.item);
    }

    
  }

  deleteItem(id:string){
    this.magacinService.deleteItem(id)
    .subscribe(
      response => {
        this.getAllItems();
      }
    );
  }

  populateForm(item: Item)
  {
    this.item = item;
  }

  updateItem(item:Item)
  {
    this.magacinService.updateItem(item)
    .subscribe(
      response =>{
        this.getAllItems();
      }
    )
  }

}
