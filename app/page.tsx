"use client";

import { useState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setLoggedIn(true);
      window.location.href = "/dashboard"; // Dev: HTTP server handles it, Prod: use Next.js Link
    }
  }, [router]);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.api) {
      window.api = {
        getSales: async () => [],
        saveSales: async () => true,
        deleteSale: async () => true,

        registerUser: async (email: string, password: string) => {
          console.log("Simulated register:", email);
          return { success: true };
        },

        loginUser: async (email: string, password: string) => {
          console.log("Simulated login:", email);
          return { success: true };
        },
      };
    }
  }, []);

  async function handleLogin() {
    const res = await window.api.loginUser(email, password);

    if (res.success) {
      localStorage.setItem("userEmail", email);
      router.push("/dashboard");
    } else {
      setMessage(res.message || "Login failed");
    }
  }

  async function handleRegister() {
    if (!email || !password) {
      setMessage("Email and password required");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const res = await window.api.registerUser(email, password);

    if (res.success) {
      setMessage("Registration successful! You can now login.");
      setMode("login");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } else {
      setMessage(res.message || "Registration failed");
    }
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="border p-6 rounded w-96 shadow">

        {/* Switch buttons */}
        <div className="flex mb-4">
          <button
            onClick={() => { setMode("login"); setMessage(""); }}
            className={`flex-1 p-2 ${mode === "login" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Login
          </button>

          <button
            onClick={() => { setMode("register"); setMessage(""); }}
            className={`flex-1 p-2 ${mode === "register" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Register
          </button>
        </div>

        {/* Email */}
        <input
          className="border w-full p-2 mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          className="border w-full p-2 mb-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Confirm password (only register) */}
        {mode === "register" && (
          <input
            type="password"
            className="border w-full p-2 mb-2"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        {/* Submit button */}
        <button
          onClick={mode === "login" ? handleLogin : handleRegister}
          className="bg-green-500 text-white w-full p-2 rounded"
        >
          {mode === "login" ? "Login" : "Register"}
        </button>

        {/* Message */}
        {message && (
          <p className="text-red-500 mt-3 text-sm text-center">
            {message}
          </p>
        )}

      </div>
    </div>
  );
}