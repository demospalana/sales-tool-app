"use client";

import React from "react";

//Sale Type
export type Sale = {
    datetime: string;
    customer: string;
    qty: number;
    amount: number;
}

//Props
type SalesTableProps = {
    rows: Sale[];
}

//Format number to Peso with commas
function formatPeso(value: number) {
    return `₱${value.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
}

export default function SalesTable({ rows }: SalesTableProps) {
    return(
        <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px"
        }}>
        <thead>
            <tr style={{ backgroundColor: "#eee" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Date & Time</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Customer Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Qty</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Amount</th>
            </tr>
        </thead>
        <tbody>
            {rows.map((row, index) => (
            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? "#fff" : "#f7f7f7" }}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row.datetime}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row.customer}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row.qty}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{formatPeso(row.amount)}</td>
            </tr>
            ))}
        </tbody>
        </table>
    );
}