import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // ✅ add this
import { CommonModule } from '@angular/common'; // ✅ add this

import { PricingService } from '../services/pricing.service';
import { PricingRecord } from '../models/pricing-record';

@Component({
  selector: 'app-search',
  standalone: true,                     // ✅ must be standalone
  imports: [CommonModule, FormsModule], // ✅ add FormsModule here
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {

  storeId: string = '';
  sku: string = '';

  records: PricingRecord[] = [];

  constructor(private pricingService: PricingService) {}

  search() {

    this.pricingService.search(this.storeId, this.sku)
      .subscribe((data: PricingRecord[]) => {   
        this.records = data;
      });

  }

}