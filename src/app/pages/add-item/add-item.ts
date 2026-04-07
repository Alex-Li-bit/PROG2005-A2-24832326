import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-item.html',
  styleUrls: ['./add-item.css']
})
export class AddItemComponent {
  item = {
    name: '',
    category: '',
    price: '',
    quantity: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    console.log('提交商品:', this.item);
    this.router.navigate(['/']);
  }
}