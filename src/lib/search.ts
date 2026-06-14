import { Property } from './types';
import { MOCK_PROPERTIES } from './mockData';

export function searchProperties(query: string): Property[] {
  if (!query.trim()) return [];

  const q = query.toLowerCase();

  return MOCK_PROPERTIES.filter((p) => {
    const full = `${p.address} ${p.city} ${p.state} ${p.zip} ${p.county} ${p.parcelId} ${p.owner.name}`.toLowerCase();
    return full.includes(q);
  });
}

export function getPropertyById(id: string): Property | null {
  return MOCK_PROPERTIES.find((p) => p.id === id) ?? null;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
