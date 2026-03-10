export {};

declare global {
  interface Window {
    api: {
      getSales: () => Promise<Sale[]>;
      saveSales: (sales: Sale[]) => Promise<boolean>;
      deleteSale: (sale: Sale) => Promise<boolean>;
      registerUser: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
      loginUser: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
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

export type User = {
  email: string;
  password: string;
};

// Database structure in lowdb
export type DB = {
  sales: Sale[];
  users: User[];
};