import { Component, Input } from '@angular/core';

export interface Reward {
  pk: number;
  name: string;
  points: number;
  display_img_url?: string;
  quantity?: number | null;
  valid_until?: string;
  low_quantity?: number;
}

@Component({
  selector: 'app-reward-card',
  templateUrl: './reward-card.component.html',
  styleUrls: ['./reward-card.component.css']
})
export class RewardCardComponent {
  @Input() reward!: Reward;

  onRedeem(): void {
    if (this.reward.quantity === 0) {
      alert('Sorry, this reward is out of stock!');
      return;
    }
    alert(`You have chosen to redeem: ${this.reward.name}`);
  }
}
