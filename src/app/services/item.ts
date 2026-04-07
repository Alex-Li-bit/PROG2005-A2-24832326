import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Item {
  items: any[] = [];

  getItems() {
    return this.items;
  }

  addItem(item: any) {
    this.items.push(item);
  }
}