import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PricingRecord } from '../models/pricing-record';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PricingService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  search(storeId: string, sku: string) {
    return this.http.get<PricingRecord[]>(
      `${this.apiUrl}/search?storeId=${storeId}&sku=${sku}`
    );
  }

  update(record: PricingRecord) {
    return this.http.put(
      `${this.apiUrl}/${record.id}`,
      record
    );
  }

}