import type {
    Banner,
    Category,
    Product,
} from '../types/home.types';

export type CatalogRow = Record<string, unknown>;

export function firstValue(
  row: CatalogRow,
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

export function textValue(
  row: CatalogRow,
  fields: string[],
): string | undefined {
  const value = firstValue(row, fields);

  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
    : undefined;
}

export function mapCategory(row: CatalogRow): Category {
  return {
    id: textValue(row, ['id', 'slug', 'name', 'title']) ?? '',
    label: textValue(row, ['name', 'title', 'label']) ?? 'Category',
  };
}

export function mapProduct(row: CatalogRow): Product {
  const price = firstValue(row, ['price', 'sale_price', 'amount']);
  const compareAtPrice = firstValue(row, [
    'compare_at_price',
    'original_price',
    'list_price',
  ]);

  return {
    id: textValue(row, ['id', 'product_id', 'slug']) ?? '',
    name: textValue(row, ['name', 'title', 'product_name']) ?? 'NOVA essential',
    imageUrl: textValue(row, [
      'image_url',
      'image',
      'thumbnail_url',
      'cover_image',
      'photo_url',
    ]),
    price: typeof price === 'number' || typeof price === 'string'
      ? String(price)
      : undefined,
    compareAtPrice:
      typeof compareAtPrice === 'number' ||
      typeof compareAtPrice === 'string'
        ? String(compareAtPrice)
        : undefined,
    categoryId: textValue(row, ['category_id']),
    categoryName: textValue(row, ['category_name']),
  };
}

export function mapBanner(row: CatalogRow): Banner {
  return {
    title: textValue(row, ['title', 'name', 'headline']) ?? 'AFTERHOURS',
    eyebrow: textValue(row, ['eyebrow', 'tagline', 'label']),
    subtitle: textValue(row, ['subtitle', 'description', 'body']),
    imageUrl: textValue(row, [
      'image_url',
      'image',
      'banner_image',
      'cover_image',
    ]),
    actionLabel:
      textValue(row, ['button_text', 'cta_label', 'action_label']) ??
      'Shop the drop',
    productId: textValue(row, ['product_id']),
  };
}