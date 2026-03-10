"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    if (!email) {
      // Not logged in, redirect to login page
      router.replace("/");
      setCheckedAuth(true);
      return;
    }

    setUserEmail(email);
    setCheckedAuth(true);
  }, []);

  // Don't render sidebar until auth is checked
  if (!checkedAuth) return null;

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
      <h2 className="text-xl font-bold mb-6 px-3">
        <Link href="/dashboard">
          Dashboard
        </Link>
      </h2>

      <nav className="flex flex-col gap-2">
        <Link
          href="/dashboard/sales-tool"
          className="hover:bg-gray-700 px-3 py-2 rounded"
        >
          Paste Source Data
        </Link>

        <Link
          href="/dashboard/reports"
          className="hover:bg-gray-700 px-3 py-2 rounded"
        >
          Saved Reports
        </Link>
      </nav>
    </aside>
  );
}