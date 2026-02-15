import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PricingService } from '../services/pricing.service';
import { PricingRecord } from '../models/pricing-record';

@Component({
  selector: 'app-pricing-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pricing-table.component.html',
  styleUrls: ['./pricing-table.component.css']
})
export class PricingTableComponent {

  searchModel = {
    storeId: '',
    sku: ''
  };

  data: PricingRecord[] = [];

  editingRowId: number | null = null;

  constructor(private service: PricingService) {}

  search() {

    this.service.search(
      this.searchModel.storeId,
      this.searchModel.sku
    )
    .subscribe((res: PricingRecord[]) => {
      this.data = res;
    });

  }

  edit(row: PricingRecord) {
    this.editingRowId = row.id;
  }

  save(row: PricingRecord) {

    this.service.update(row)
      .subscribe(() => {

        alert("Record Updated Successfully");

        this.editingRowId = null;

      });

  }

  cancel() {
    this.editingRowId = null;
  }

}