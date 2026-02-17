
import { Product, Order, OrderStatus, Ingredient, Staff } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Iced Americano',
    category: 'Coffee',
    price: 2.50,
    description: 'Pure espresso shots diluted with chilled water and served over ice.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQJtMEl7qf7zil_RDEguH0Y5y-yeTAGd-ZZ5ehPc51FTIjpnbsNcQxcDdR4kuA_d9QfAjKDb86Wko0r9M6QWf-_b9v6PGNWA_ACLw7v_ZI0K9IWAY4GVQn5-E5Ps3ngVH1LtIgD8vrDs6wYKljrqgW6izCtSsXUFCzlwqn9c64nEIFXvRLvFaYWrI_iy2dqhVq4bXA-12UJKcPSp8x4sjy-9z-ZS_ARpES4csSC3z_ChUL3Eav3hA6kNg1u9ccAUZHWxVQhvllWp8',
    rating: 4.9,
    reviews: 120,
    tag: 'Bestseller'
  },
  {
    id: '2',
    name: 'Caramel Macchiato',
    category: 'Coffee',
    price: 3.75,
    description: 'Freshly steamed milk with vanilla-flavored syrup, marked with espresso.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhre-ebRXc7Vu0VfC9L4vsKCprvuo6bTqo-xbm-tPTuezMg89DSyKGjmyaq4EHfOWn-eBAdjKq8UJdVt3MG7k-xzKKjuGAwWtupeb4EqY2x4CJp8fpheQzP-bxIdqiS2CS-YF_W7KyjCh611I4jxILwmRypB2GaQKLP_MzGAZTE0IWHmYjGCxmAVUEHc5AiTsQn2VfOVLKvLm6zsu_VAT4zs4tEUcruGFlP2YILy95SuuA5zBkLWSBWLwuAq4JvaQ7t9yUYM6Qa2k',
    rating: 4.8,
    reviews: 85
  },
  {
    id: '3',
    name: 'Forest Latte',
    category: 'Coffee',
    price: 3.25,
    description: 'Our signature latte infused with a hint of local honeycomb and forest spice.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHUfNnneNv3KX56l92cieo2_lzvriGAK3EBIxJn86rUeUuKs-gIpEOttxyTWi68e73AierZlT2fu_s9oMyWcIOI0tDaX-9adHcyCtxujiRjkgWqOPqTKbjYWHCukq12xCZDxxzpKpdB2afIRZfmkQWpzVt7yhr0ssCsjNxeYwC9nf99YL6f6f7oxheNfRCdvIGsDlxCuMC5icjFPJLF-JKsK1cEkuVW68QvEi_cGRdBASK016e6ZrDcocaSUwli6QqhqoC4TP-6uw',
    rating: 5.0,
    reviews: 200
  },
  {
    id: '4',
    name: 'Mocha Frappe',
    category: 'Coffee',
    price: 4.25,
    description: 'Ice, whole milk, coffee and rich chocolate sauce blended together.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgU_3UfQSk3RDxZUIlKKHuK4yHm_bT7uuLihata8d42uuj3AJO0r3LlCU-zWB5KQnOdAd932yBHw2PAaJRpoA2mDjizj3o6XaI04aIw5rip9x7kuMmLxiVt3TS6gqIJCMGD_ArDRJMwa3wujGm4qOz7ktnuIxgoWY5d3kRTx5jG1ygLZpalKoQ2c1uJQXJ9g9srlR6FXoILIlm69G8OY4vYnO8UtaBKaE9o11bzPXxCxXWtAYRTxXI-_8FboTlB5SIwr-AspXsJ6c',
    rating: 4.7,
    reviews: 42,
    tag: 'Cold'
  },
  {
    id: '5',
    name: 'Cappuccino',
    category: 'Coffee',
    price: 3.00,
    description: 'A balanced blend of espresso, steamed milk, and a thick layer of foam.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuq02ikx3UQD5XUHElv7K4r7hSWZu-_ZLxAk5up-1khEQuBBYnOTdstJ1iXTU-aYtKOroSGtnLwlaLHeRNGnwrdMT0PVHL6VB6_2vs9BvKkaQdCzu1Vj70-VF1eT_lY4SUECGk0WgIvCbltsTjI5M-JAg4S-zqOzsn3Kq9VJw4Ct4-tB1DHXSV3qhZza6MZTxRSSs_fDEyHTnV4qqmWOCNEZCaQmGbc3dew1_D2kJhDQF8ws3737kopFElirZ2c3VaSA7XlpsuWkY',
    rating: 4.6,
    reviews: 98
  },
  {
    id: '6',
    name: 'Espresso Double',
    category: 'Coffee',
    price: 2.00,
    description: 'A concentrated shot of coffee with a rich crema and intense forest notes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA40ImS2XTMrPu_DS1zbDHvk5HVfbwvtt8QJ3g5VLOqnJBKVQZ7LzQtxgqoIbYrpUEGEM3Mb07HQy2PsdB_OmV1e_uipOsKuicClK9_5l0ObQCLImvqMPomVcvNketsWpyWWvGlrXeSyEswcCb5R-AzJ6NYmtbw1Lth0cbF07nH4l9WwIuCwsd6fKWPnyE0FiPqT2fLsyz2cwao3n6yBjqCt34y3aSqJX2VxlhYNPscGYbzWYnp_GiXINhqp3jWefs3tcaSuCzHSNI',
    rating: 4.9,
    reviews: 56
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: '1024',
    table: 'Table T-04',
    status: OrderStatus.PENDING,
    type: 'Dine-in',
    paymentStatus: 'AWAITING',
    waitingTime: '08:45',
    items: [
      { id: '1', name: 'Iced Latte (L)', qty: 1, price: 3.50, notes: '+ Extra Shot, Oat Milk' },
      { id: '2', name: 'Avocado Toast', qty: 1, price: 5.50, notes: 'No onions' }
    ]
  },
  {
    id: '1028',
    table: 'Table T-12',
    status: OrderStatus.PENDING,
    type: 'Dine-in',
    paymentStatus: 'AWAITING',
    waitingTime: '01:20',
    items: [
      { id: '3', name: 'Cappuccino (M)', qty: 2, price: 3.00, notes: 'Brown Sugar' }
    ]
  },
  {
    id: '1021',
    table: 'Takeaway',
    customerName: 'B. Sophea',
    status: OrderStatus.PREPARING,
    type: 'Takeaway',
    paymentStatus: 'PAID',
    waitingTime: '03:45',
    items: [
      { id: '4', name: 'Espresso Romano', qty: 1, price: 2.50 },
      { id: '5', name: 'Flat White (S)', qty: 1, price: 3.00 }
    ]
  },
  {
    id: '1015',
    table: 'Table T-02',
    status: OrderStatus.READY,
    type: 'Dine-in',
    paymentStatus: 'AWAITING',
    waitingTime: '12:00',
    items: [
      { id: '6', name: 'Latte', qty: 3, price: 14.50 }
    ]
  }
];

export const MOCK_INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Arabica Roast (Whole)', sku: 'COF-AR-001', category: 'Coffee Beans', stockLevel: 1.2, unit: 'kg', minLevel: 5.0, status: 'LOW STOCK' },
  { id: '2', name: 'Full Cream Milk', sku: 'MLK-FC-001', category: 'Dairy', stockLevel: 24.5, unit: 'L', minLevel: 10.0, status: 'HEALTHY' },
  { id: '3', name: 'Vanilla Syrup', sku: 'SYP-VN-012', category: 'Sweeteners', stockLevel: 3.8, unit: 'L', minLevel: 2.0, status: 'ADEQUATE' },
  { id: '4', name: 'Paper Cups (12oz)', sku: 'SUP-CUP-012', category: 'Supplies', stockLevel: 45, unit: 'pcs', minLevel: 500, status: 'URGENT' }
];

export const MOCK_STAFF: Staff[] = [
  { id: '1', name: 'Sok Vanna', role: 'Manager', status: 'Clocked In', ordersHandled: 1520, avgPrepTime: '03:10', rating: 4.9, image: 'https://picsum.photos/seed/vanna/100/100' },
  { id: '2', name: 'Chan Sophea', role: 'Barista', status: 'Clocked In', ordersHandled: 845, avgPrepTime: '02:45', rating: 4.8, image: 'https://picsum.photos/seed/sophea/100/100' },
  { id: '3', name: 'Nget Dara', role: 'Barista', status: 'On Break', ordersHandled: 124, avgPrepTime: '04:12', rating: 4.2, image: 'https://picsum.photos/seed/dara/100/100' },
  { id: '4', name: 'Phal Borin', role: 'Cashier', status: 'Clocked In', ordersHandled: 2310, avgPrepTime: '01:20', rating: 4.7, image: 'https://picsum.photos/seed/borin/100/100' },
  { id: '5', name: 'Keo Leakena', role: 'Barista', status: 'Clocked Out', ordersHandled: 92, avgPrepTime: '03:55', rating: 4.5, image: 'https://picsum.photos/seed/leakena/100/100' }
];
