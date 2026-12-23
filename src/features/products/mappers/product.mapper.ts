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

export function mapProduct(row: ProductRow): Product {
  return {
    id: getText(row, ['id', 'product_id', 'slug']) ?? '',
    name: getText(row, ['name', 'title', 'product_name']) ?? 'NOVA essential',
    imageUrl: getText(row, [
      'image_url',
      'image',
      'thumbnail_url',
      'cover_image',
      'photo_url',
    ]),
    price: getText(row, ['price', 'sale_price', 'amount']),
    compareAtPrice: getText(row, [
      'compare_at_price',
      'original_price',
      'list_price',
    ]),
    categoryId: getText(row, ['category_id']),
    categoryName: getText(row, ['category_name']),
  };
}