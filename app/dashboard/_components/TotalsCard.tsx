"use client";

import React from "react";

//Props definition
type totalCardProps = {
    total: number;
    percent15: number;
    percent30: number;
    percent50: number;
};

//Format number to Peso with commas
function formatPeso(value: number) {
    return `₱${value.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
}

export default function TotalsCard({ total, percent15, percent30, percent50 }: totalCardProps) {
    return(
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "10px",
            marginTop: "10px",
            textAlign: "left",
        }}>
            <h2>Totals</h2>
            <p><strong>Total:</strong> {formatPeso(total)}</p>
            <p><strong>15%:</strong> {formatPeso(percent15)}</p>
            <p><strong>30%:</strong> {formatPeso(percent30)}</p>
            <p><strong>50%:</strong> {formatPeso(percent50)}</p>
        </div>
    );
}