import type { Sale } from "../../../global";

/**
 * Get all sales
 */
export async function getSales(): Promise<Sale[]> {
  if (typeof window !== "undefined" && window.api?.getSales) {
    const sales = (await window.api.getSales()) ?? [];

    // Sort newest first
    return sales.sort(
      (a, b) =>
        new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
    );
  }

  console.warn("Electron API not available");
  return [];
}

/**
 * Save sales
 */
export async function saveSales(sales: Sale[]): Promise<boolean> {
  if (typeof window !== "undefined" && window.api?.saveSales) {
    return window.api.saveSales(sales);
  }

  console.warn("Electron API not available");
  return false;
}

/**
 * Delete sale
 */
export async function deleteSale(sale: Sale) {
  if (typeof window !== "undefined" && window.api?.deleteSale) {
    return window.api.deleteSale(sale);
  }

  console.warn("Electron API not available");
  return false;
}