import type { Banner } from '../types/banner.types';

type BannerRow = Record<string, unknown>;

function getValue(row: BannerRow, fields: string[]): unknown {
  for (const field of fields) {
    const value = row[field];

    if (value !== null && value !== undefined && value !== '') {
      return value;
    }
  }

  return undefined;
}

function getText(
  row: BannerRow,
  fields: string[],
): string | undefined {
  const value = getValue(row, fields);

  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
    : undefined;
}

export function mapBanner(row: BannerRow): Banner {
  return {
    id: getText(row, ['id', 'banner_id', 'uuid']) ?? '',
    title: getText(row, ['title', 'name', 'headline']) ?? 'AFTERHOURS',
    eyebrow: getText(row, ['eyebrow', 'tagline', 'label']),
    subtitle: getText(row, ['subtitle', 'description', 'body']),
    imageUrl: getText(row, [
      'image_url',
      'image',
      'banner_image',
      'cover_image',
    ]),
    actionLabel:
      getText(row, ['button_text', 'cta_label', 'action_label']) ??
      'Shop the drop',
    productId: getText(row, ['product_id']),
  };
}