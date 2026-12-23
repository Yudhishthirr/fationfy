import type { Product } from '@/features/products/types/product.types';

type ProductRow = Record<string, unknown>;

function getValue(
  row: ProductRow,
  fields: string[],
): unknown {
  for (const field of fields) {
    const value = row[field];

    if (value !== null && value !== undefined && value !== '') {
      return value;
    }
  }

  return undefined;
}

function getText(
  row: ProductRow,
  fields: string[],
): string | undefined {
  const value = getValue(row, fields);

  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
    : undefined;
}



export function mapProduct(row: any): Product {
  return {
    id: row.id,
    categoryId: row.category_id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    price: Number(row.price),
    compareAtPrice:
      row.compare_at_price != null
        ? Number(row.compare_at_price)
        : null,
    imageUrl: row.image_url,
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    isActive: row.is_active ?? true,
    createdAt: row.created_at,
  };
}