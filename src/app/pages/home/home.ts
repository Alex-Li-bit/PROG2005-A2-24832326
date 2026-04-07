import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  items = [
    { id: 1, name: 'Test Item', category: 'Electronics', quantity: 10, price: 99, isHot: true }
  ];
  searchTerm = '';

  get filteredItems() {
    return this.items.filter(item => 
      item.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}