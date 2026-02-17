
export enum OrderStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  READY = 'READY',
  COMPLETED = 'COMPLETED'
}

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
  notes?: string;
}

export interface Order {
  id: string;
  table: string;
  customerName?: string;
  status: OrderStatus;
  items: OrderItem[];
  waitingTime: string; // MM:SS format
  type: 'Dine-in' | 'Takeaway' | 'Delivery';
  paymentStatus: 'PAID' | 'AWAITING' | 'REFUNDED';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  tag?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  sku: string;
  category: string;
  stockLevel: number;
  unit: string;
  minLevel: number;
  status: 'LOW STOCK' | 'HEALTHY' | 'ADEQUATE' | 'URGENT';
}

export interface Staff {
  id: string;
  name: string;
  role: 'Barista' | 'Manager' | 'Cashier' | 'Kitchen';
  status: 'Clocked In' | 'Clocked Out' | 'On Break';
  ordersHandled: number;
  avgPrepTime: string;
  rating: number;
  image: string;
}
