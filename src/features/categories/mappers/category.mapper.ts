import type { Category } from '../types/category.types';

type CategoryRow = Record<string, unknown>;

function getValue(row: CategoryRow, fields: string[]): unknown {
  for (const field of fields) {
    const value = row[field];

    if (value !== null && value !== undefined && value !== '') {
      return value;
    }
  }

  return undefined;
}

function getText(
  row: CategoryRow,
  fields: string[],
): string | undefined {
  const value = getValue(row, fields);

  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
    : undefined;
}

export function mapCategory(row: CategoryRow): Category {
  return {
    id: getText(row, ['id', 'slug', 'name', 'title']) ?? '',
    label: getText(row, ['name', 'title', 'label']) ?? 'Category',
  };
}