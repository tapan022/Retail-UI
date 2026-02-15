export interface PricingRecord {
  id: number;
  storeId: string;
  sku: string;
  productName: string;
  price: number;
  pricingDate: Date;
  createdDate: Date;
}