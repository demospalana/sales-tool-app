"use client";

import { useState, useEffect } from "react";
import type { Sale } from "../../../global";
import { getSales, deleteSale } from "@/_utils/electronApi";

export default function ReportsPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [filterDate, setFilterDate] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 50;

  useEffect(() => {
    async function load() {
      const data = await getSales();
      setSales(data);
      setPage(1);
    }
    load();
  }, []);

  const filtered = sales
    .filter((s) => !filterDate || s.datetime.startsWith(filterDate))
    .sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());

  const totalPages = Math.ceil(filtered.length / pageSize);
  const pageEntries = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleDelete = async (sale: Sale) => {
    const confirmed = confirm(`Delete ${sale.customer} - ${sale.datetime}?`);
    if (!confirmed) return;

    await deleteSale(sale);
    const updated = await getSales();
    setSales(updated);
  };

  const formatPeso = (value: number) =>
    new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(value);

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Saved Sales</h1>

      <div className="mb-4">
        <label className="mr-2">Filter by date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => { setFilterDate(e.target.value); setPage(1); }}
          className="border p-1 rounded"
        />
        {filterDate && (
          <button
            onClick={() => setFilterDate("")}
            className="ml-2 px-2 py-1 bg-gray-300 rounded"
          >
            Clear
          </button>
        )}
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-2 py-1">DateTime</th>
            <th className="border px-2 py-1">Customer</th>
            <th className="border px-2 py-1">Qty</th>
            <th className="border px-2 py-1">Amount</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pageEntries.map((sale, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-100"}>
              <td className="border px-2 py-1">{sale.datetime}</td>
              <td className="border px-2 py-1">{sale.customer}</td>
              <td className="border px-2 py-1">{sale.qty}</td>
              <td className="border px-2 py-1">{formatPeso(sale.amount)}</td>
              <td className="border px-2 py-1">
                <button
                  onClick={() => handleDelete(sale)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="mt-2 flex justify-center space-x-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-2 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-2 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}