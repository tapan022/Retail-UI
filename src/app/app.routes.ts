import { Routes } from '@angular/router';

import { PricingTableComponent } from './pricing-table/pricing-table.component';
import { UploadComponent } from './upload/upload.component';

export const routes: Routes = [

  { path: 'upload', component: UploadComponent },

  { path: 'search', component: PricingTableComponent },

  { path: '', redirectTo: 'search', pathMatch: 'full' }

];