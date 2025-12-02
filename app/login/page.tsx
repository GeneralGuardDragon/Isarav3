"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const dummyUser = {
    email: "admin@admin.com",
    password: "admin",
    name: "Admin Isyara",
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) router.push("/");
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      form.email === dummyUser.email &&
      form.password === dummyUser.password
    ) {
      localStorage.setItem("user", JSON.stringify(dummyUser));
      router.push("/");
    } else {
      setError("Email atau password salah ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-cyan-200/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-cyan-300 text-center">
        {/* 🔹 Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/isaraa.png"
            alt="Logo Isyara"
            width={140}
            height={60}
            priority
            className="object-contain"
          />
        </div>

        {/* Judul */}
        <h1 className="text-3xl font-bold text-cyan-700 mb-3">
          Selamat Datang 👋
        </h1>
        <p className="text-gray-700 mb-6 text-sm">
          Silakan login untuk melanjutkan ke aplikasi Isyara.
        </p>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 
                       bg-white text-gray-800 placeholder-gray-500"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-cyan-500 
                       bg-white text-gray-800 placeholder-gray-500"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          {error && (
            <p className="text-red-600 text-center text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-cyan-600 text-white py-2 rounded-lg hover:bg-cyan-700 transition-all font-semibold shadow"
          >
            Login
          </button>
        </form>

        {/* Info akun demo */}
        <div className="mt-6 text-center text-xs text-gray-700">
          <p>Gunakan akun demo:</p>
          <p className="font-semibold text-gray-800">
            Email: admin@admin.com <br />
            Password: admin
          </p>
        </div>
      </div>
    </div>
  );
}
