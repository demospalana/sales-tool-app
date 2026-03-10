import type { Sale } from "../../../global";

export function parseSales(text: string): Sale[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");

  // Check if the first line looks like a header
  const firstLine = lines[0] ?? "";
  const headerKeywords = ["datetime", "customer", "qty", "amount"];
  const isHeader = headerKeywords.some((kw) =>
    firstLine.toLowerCase().includes(kw)
  );

  // Remove header if detected
  const dataLines = isHeader ? lines.slice(1) : lines;

  const sales: Sale[] = dataLines.map((line) => {
    const parts = line.split(/\t| {2,}/).map((p) => p.trim());
    const [datetime, customer, qtyStr, amountStr] = parts;

    return {
      datetime,
      customer,
      qty: Number(qtyStr),
      amount: Number(amountStr),
    };
  });

  return sales;
}