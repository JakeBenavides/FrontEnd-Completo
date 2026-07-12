import { Product } from './Product';

export interface Receipt {
  id: number;
  userId: number;
  products: Product[];
  total: number;
  date: string;
}