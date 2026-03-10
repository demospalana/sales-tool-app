"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Sale } from "../../global";
import { getSales } from "@/_utils/electronApi";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [sales, setSales] = useState<Sale[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null); // null = not checked yet

  // Check login
  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    if (!email) {
      router.replace("/"); // redirect to login
      setAuthenticated(false);
      return;
    }

    setUserEmail(email);
    setAuthenticated(true);

    async function loadSales() {
      const data = await getSales();
      setSales(data);
    }

    loadSales();
  }, []);

  // Don't render anything until auth is checked
  if (authenticated === null) return null;
  if (authenticated === false) return null;

  const totalSales = sales.reduce((sum, s) => sum + s.amount, 0);
  const transactions = sales.length;
  const recent = sales.slice(0, 10);

  return (
    <>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border p-4 rounded">
          <h2 className="text-sm text-gray-500">Total Sales</h2>
          <p className="text-xl font-bold">₱{totalSales.toLocaleString()}</p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="text-sm text-gray-500">Transactions</h2>
          <p className="text-xl font-bold">{transactions}</p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="text-sm text-gray-500">Average Sale</h2>
          <p className="text-xl font-bold">
            ₱{transactions ? (totalSales / transactions).toFixed(2) : 0}
          </p>
        </div>
      </div>

      <div className="mb-6 flex gap-4">
        <Link
          href="/dashboard/sales-tool"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Paste Source Data
        </Link>

        <Link
          href="/dashboard/reports"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          View Reports
        </Link>
      </div>

      <h2 className="text-lg font-semibold mb-2">Recent Sales</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-2 py-1">DateTime</th>
            <th className="border px-2 py-1">Customer</th>
            <th className="border px-2 py-1">Amount</th>
          </tr>
        </thead>
        <tbody>
          {recent.map((sale, i) => (
            <tr key={i}>
              <td className="border px-2 py-1">{sale.datetime}</td>
              <td className="border px-2 py-1">{sale.customer}</td>
              <td className="border px-2 py-1">₱{sale.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}