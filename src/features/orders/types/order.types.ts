export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'card' | 'upi' | 'cod';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded';

// Delivery address snapshot
export type OrderAddress = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

// Orders table
export type Order = {
  id: string;
  order_number: string;
  user_id: string;

  status: OrderStatus;

  payment_method: PaymentMethod;
  payment_status: PaymentStatus;

  subtotal: number;
  shipping_fee: number;
  tax: number;
  total: number;

  delivery_name: string;
  delivery_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_state: string;
  delivery_pincode: string;

  created_at: string;
  updated_at: string;
};

// Order items table
export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;

  product_name: string;
  product_image: string | null;

  price: number;
  quantity: number;
  size: string | null;

  created_at: string;
};

// Order with its products
export type OrderWithItems = Order & {
  items: OrderItem[];
};

// Payload for creating an order
export type CreateOrderInput = {
  payment_method: PaymentMethod;
  address: OrderAddress;

  items: {
    product_id: string;
    quantity: number;
    size?: string | null;
  }[];
};

// Result returned after creating an order
export type CreateOrderResult = {
  success: boolean;
  order: OrderWithItems;
};