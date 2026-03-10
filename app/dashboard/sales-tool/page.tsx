"use client";

import { useState, useEffect } from "react";
import { parseSales } from "@/_utils/parseSales";
import { calculateTotals } from "@/_utils/calcTotals";
import TotalsCard from "@/_components/TotalsCard";
import SalesTable from "@/_components/SalesTable";
import type { Sale } from "../../../global";

export default function SalesToolPage() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Sale[]>([]);
  const [totals, setTotals] = useState<{
    total: number;
    percent15: number;
    percent30: number;
    percent50: number;
  } | null>(null);

  // Dev fallback for window.api
  useEffect(() => {
    if (typeof window !== "undefined" && !window.api) {
        window.api = {
        saveSales: async (sales: Sale[]) => {
            console.log("Simulated save:", sales);
            return true;
        },
        getSales: async () => {
            return [];
        },
        deleteSale: async (sale: Sale) => {
            console.log("Simulated delete:", sale);
            return true;
        },

        // new functions for login/register
        registerUser: async () => {
            console.log("Simulated register");
            return { success: true };
        },

        loginUser: async () => {
            console.log("Simulated login");
            return { success: true };
        },
        };
    }
  }, []);

  // Parse pasted text
  function parse() {
    if (!text.trim()) return;

    const parsed = parseSales(text);
    const totals = calculateTotals(parsed);

    setRows(parsed);
    setTotals(totals);
  }

  // Save report to Electron
  async function saveReport() {
    if (!rows.length) return;

    let existingSales: Sale[] = [];
    if (window.api?.getSales) {
      const data = await window.api.getSales();
      existingSales = Array.isArray(data) ? data : [];
    }

    // Remove duplicates
    const uniqueSales = rows.filter(
      (sale) =>
        !existingSales.some(
          (ex) =>
            ex.datetime === sale.datetime &&
            ex.customer === sale.customer &&
            ex.qty === sale.qty &&
            ex.amount === sale.amount
        )
    );

    if (!uniqueSales.length) {
      alert("No new entries to save (duplicates skipped).");
      return;
    }

    if (window.api?.saveSales) {
      await window.api.saveSales(uniqueSales);
      alert("Report saved!");

      // Clear after saving
      setRows([]);
      setTotals(null);
      setText("");
    } else {
      console.error("Electron API not available");
    }
  }

  return (
    <>
      <textarea
        className="w-full border border-gray-300 rounded h-30 p-2"
        placeholder="Paste Source Data"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white p-2 rounded cursor-pointer mt-2"
        onClick={parse}
      >
        Parse Data
      </button>

      {totals && rows.length > 0 && (
        <>
          <SalesTable rows={rows} />
          <TotalsCard {...totals} />
          <button
            className="bg-green-500 text-white p-2 rounded cursor-pointer mt-2"
            onClick={saveReport}
          >
            Save Report
          </button>
        </>
      )}
    </>
  );
}