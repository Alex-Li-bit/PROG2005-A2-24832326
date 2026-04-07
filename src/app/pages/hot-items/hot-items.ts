import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// 修正路径：从 ../services/ 改为 ../../services/（多一级 ../，匹配文件夹层级）
import { Item } from '../../services/item';

@Component({
  selector: 'app-hot-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hot-items.html',
  styleUrls: ['./hot-items.css']
})
export class HotItemsComponent implements OnInit {
  hotItems: any[] = [];

  constructor(private item: Item) {}

  ngOnInit(): void {
    // 过滤出 isHot 为 true 的商品
    this.hotItems = this.item.getItems().filter((item: any) => item.isHot);
  }
}