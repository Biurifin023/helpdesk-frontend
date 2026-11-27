export function parseBRL(value: string): number {
  return Number(value.replace(/[^\d,]/g, "").replace(",", ".")) || 0;
}

export function formatBRL(value: number): string {
  return `R$ ${value.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}
