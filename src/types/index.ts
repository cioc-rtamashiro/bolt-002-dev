export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  barcode?: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Receipt {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  timestamp: Date;
  cashReceived?: number;
  change?: number;
}

export type PaymentMethod = 'cash' | 'credit' | 'debit' | 'mobile';

export interface Transaction {
  id: string;
  receipt: Receipt;
  timestamp: Date;
}