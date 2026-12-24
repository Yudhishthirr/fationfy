
import { getSupabaseClient } from '@/lib/supabase';

import type {
    CreateOrderInput,
    CreateOrderResult,
    OrderItem,
    OrderWithItems,
} from '../types/order.types';

// Fetch all orders
export async function fetchOrders(): Promise<OrderWithItems[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login to view your orders.');
  }

  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (ordersError) throw ordersError;

  if (!orders?.length) return [];

  const orderIds = orders.map((order) => order.id);

  const { data: orderItems, error: itemsError } = await supabase
    .from('order_items')
    .select('*')
    .in('order_id', orderIds);

  if (itemsError) throw itemsError;

  const itemsByOrder = new Map<string, OrderItem[]>();

  (orderItems ?? []).forEach((item) => {
    const existing = itemsByOrder.get(item.order_id) ?? [];

    existing.push({
      ...item,
      price: Number(item.price),
      quantity: Number(item.quantity),
    });

    itemsByOrder.set(item.order_id, existing);
  });

  return orders.map((order) => ({
    ...order,
    subtotal: Number(order.subtotal),
    shipping_fee: Number(order.shipping_fee),
    tax: Number(order.tax),
    total: Number(order.total),
    items: itemsByOrder.get(order.id) ?? [],
  })) as OrderWithItems[];
}

// Fetch single order
export async function fetchOrderById(
  orderId: string
): Promise<OrderWithItems> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login to view your order.');
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .eq('user_id', user.id)
    .single();

  if (orderError) throw orderError;

  const { data: items, error: itemsError } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', order.id);

  if (itemsError) throw itemsError;

  return {
    ...order,
    subtotal: Number(order.subtotal),
    shipping_fee: Number(order.shipping_fee),
    tax: Number(order.tax),
    total: Number(order.total),
    items: (items ?? []).map((item) => ({
      ...item,
      price: Number(item.price),
      quantity: Number(item.quantity),
    })),
  } as OrderWithItems;
}

// Create order
export async function createOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  // 1. Authenticate user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login before placing an order.');
  }

  if (!input.items?.length) {
    throw new Error('Your shopping bag is empty.');
  }

  // 2. Validate items
  const productIds = input.items.map(
    (item) => item.product_id
  );

  if (new Set(productIds).size !== productIds.length) {
    throw new Error('Duplicate products are not allowed.');
  }

  for (const item of input.items) {
    if (
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 20
    ) {
      throw new Error('Invalid product quantity.');
    }
  }

  // 3. Fetch actual product details
  const { data: products, error: productsError } = await supabase
    .from('products')
    .select('id, name, price, image_url')
    .in('id', productIds);

  if (productsError) throw productsError;

  if (!products || products.length !== input.items.length) {
    throw new Error('Some products are unavailable.');
  }

  const productMap = new Map(
    products.map((product) => [product.id, product])
  );

  // 4. Prepare order items
  const orderItems = input.items.map((item) => {
    const product = productMap.get(item.product_id);

    if (!product) {
      throw new Error('Product not found.');
    }

    const price = Number(product.price);

    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Invalid product price.');
    }

    return {
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price,
      quantity: item.quantity,
      size: item.size || null,
    };
  });

  // 5. Calculate totals
  const subtotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingFee = 0;
  const tax = 0;
  const total = subtotal + shippingFee + tax;

  // 6. Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      status: 'pending',
      payment_method: input.payment_method,
      payment_status: 'pending',
      subtotal,
      shipping_fee: shippingFee,
      tax,
      total,
      delivery_name: input.address.name,
      delivery_phone: input.address.phone,
      delivery_address: input.address.address,
      delivery_city: input.address.city,
      delivery_state: input.address.state,
      delivery_pincode: input.address.pincode,
    })
    .select('*')
    .single();

  if (orderError) throw orderError;

  // 7. Insert order items
  const { data: savedItems, error: itemsError } = await supabase
    .from('order_items')
    .insert(
      orderItems.map((item) => ({
        ...item,
        order_id: order.id,
      }))
    )
    .select('*');

  if (itemsError) {
    throw new Error(
      `Order ${order.order_number} was created, but saving its items failed. Please contact support.`
    );
  }

  // 8. Clear shopping bag
  const { error: clearError } = await supabase
    .from('wishlist_items')
    .delete()
    .eq('user_id', user.id);

  if (clearError) {
    console.error('Shopping bag cleanup failed:', clearError);
  }

  // 9. Return created order
  return {
    success: true,
    order: {
      ...order,
      subtotal: Number(order.subtotal),
      shipping_fee: Number(order.shipping_fee),
      tax: Number(order.tax),
      total: Number(order.total),
      items: (savedItems ?? []).map((item) => ({
        ...item,
        price: Number(item.price),
        quantity: Number(item.quantity),
      })),
    } as OrderWithItems,
  };
}
