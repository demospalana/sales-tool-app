import type { Sale } from "../../../global";

export function parseSales(text: string): Sale[] {
    const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");

    //remove header
    const dataLines = lines.slice(1);

    const sales: Sale[] = dataLines.map((line) => {
        const parts = line.split(/\t| {2,}/).map((p) => p.trim());

        const [datetime, customer, qtyStr, amountStr] = parts;

        return {
            datetime,
            customer,
            qty: Number(qtyStr),
            amount: Number(amountStr),
        }
    });

    return sales;
}