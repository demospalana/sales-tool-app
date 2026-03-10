export {};

declare global {
  interface Window {
    api: {
      getSales: () => Promise<DayReport[]>;
      saveSales: (sales: Sale[]) => Promise<boolean>;
      deleteSale: (sale: Sale) => Promise<boolean>;
    };
  }
}

// Single sale item
export type Sale = {
  datetime: string;
  customer: string;
  qty: number;
  amount: number;
};

// Database structure in lowdb
export type DB = {
  sales: Sale[];
};