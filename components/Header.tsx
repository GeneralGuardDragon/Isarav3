"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    if (confirm("Yakin ingin logout?")) {
      localStorage.removeItem("user");
      setUser(null);
      router.push("/login");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-b from-sky-400 to-cyan-500 shadow-lg p-3 md:p-4 flex justify-between items-center z-50">
      {/* Logo dan nama */}
      <div className="flex items-center space-x-3">
        <img src="/isaraa.png" alt="Isara Logo" className="h-10 md:h-12" />
        <span className="text-white text-xl font-bold tracking-wide">Isara</span>
      </div>

      {/* Login / Logout */}
      <div className="flex items-center space-x-3">
        {user ? (
          <>
            <span className="text-white font-medium hidden sm:block">
              👋 {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-sky-300 to-cyan-400 text-sky-900 font-semibold px-5 py-2 rounded-full shadow-md hover:from-sky-400 hover:to-cyan-500 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/login">
            <button className="bg-gradient-to-r from-sky-300 to-cyan-400 text-sky-900 font-semibold px-5 py-2 rounded-full shadow-md hover:from-sky-400 hover:to-cyan-500 transition">
              Login
            </button>
          </Link>
        )}
      </div>
    </header>
  );
}