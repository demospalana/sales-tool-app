"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type HeaderProps = {};

export default function Header({}: HeaderProps) {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    setEmail(storedEmail);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    router.push("/"); // go back to login page
  };

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">
        {email ? `Welcome, ${email}` : "Welcome User!"}
      </h1>
      {email && (
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded text-sm"
        >
          Logout
        </button>
      )}
    </header>
  );
}