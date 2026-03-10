"use client";

import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
            <h2 className="text-xl font-bold mb-6 px-3">Dashboard</h2>
            <nav className="flex flex-col gap-2">
                <Link href="/dashboard/sales-tool" className="hover:bg-gray-700 px-3 py-2 rounded">
                    Paste Source Data
                </Link>
                <Link href="/dashboard/reports" className="hover:bg-gray-700 px-3 py-2 rounded">
                    Saved Reports
                </Link>
            </nav>
        </aside>
    )
}