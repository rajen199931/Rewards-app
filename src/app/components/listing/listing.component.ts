import { Component, OnInit } from '@angular/core';

interface Reward {
  pk: number;
  name: string;
  points: number;
  display_img_url?: string;
  quantity?: number | null;
  valid_until?: string;
  low_quantity?: number;
}

@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrls: ['./listing.component.css']
})
export class ListingComponent {

  search = '';
  showSort = false;
  categories = ['All', 'Electronics', 'Home', 'Groceries', 'Fashion'];

  rewards: Reward[] = [
    { pk: 1, name: 'Wireless Earbuds', points: 1200, display_img_url: 'assets/share Icon.png', quantity: 14, valid_until: '2025-12-31T00:00:00', low_quantity: 10 },
    { pk: 2, name: 'Coffee Mug', points: 150, display_img_url: 'assets/share Icon.png', quantity: 2, valid_until: '2025-06-30T00:00:00', low_quantity: 5 },
    { pk: 3, name: 'Demo reward for Purchase Price', points: 500, display_img_url: 'assets/share Icon.png', quantity: 3, valid_until: '2024-12-31T00:00:00', low_quantity: 5 },
    { pk: 4, name: 'Gift Card', points: 800, display_img_url: 'assets/share Icon.png', quantity: 0, valid_until: '2026-03-01T00:00:00', low_quantity: 10 },
    { pk: 5, name: 'Bluetooth Speaker', points: 950, display_img_url: 'assets/share Icon.png', quantity: 25, valid_until: '2025-01-15T00:00:00', low_quantity: 10 },
    { pk: 6, name: 'Apple Watch Strap', points: 300, display_img_url: 'assets/share Icon.png', quantity: 9, valid_until: '2025-08-01T00:00:00', low_quantity: 10 },
    { pk: 7, name: 'Zebra Pen Set', points: 50, display_img_url: 'assets/lion.jpg', quantity: 100, valid_until: '2025-02-01T00:00:00', low_quantity: 10 },
  ];

  sort: 'az' | 'za' | null = null;

  get filteredRewards() {
    const q = this.search.trim().toLowerCase();
    let list = this.rewards.filter(r => r.name.toLowerCase().includes(q));
    if (this.sort === 'az') list = list.sort((a, b) => a.name.localeCompare(b.name));
    if (this.sort === 'za') list = list.sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }

  SortPanel() { this.showSort = !this.showSort; }
}
