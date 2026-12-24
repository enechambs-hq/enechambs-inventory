/** Reads a typed stock count. Zero is a real count; blank or malformed is null. */
export function parseCount(text: string): number | null {
  const clean = text.trim().replace(/,/g, '');
  if (!/^(\d+(\.\d{0,3})?|\.\d{1,3})$/.test(clean)) return null;
  return Number(clean);
}

/** "+2.5" or "-3", without floating point noise. */
export function formatChange(from: number, to: number): string {
  const change = Number((to - from).toFixed(3));
  return `${change > 0 ? '+' : ''}${change}`;
}
