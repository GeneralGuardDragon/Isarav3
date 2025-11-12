"use client";

import { useState } from "react";
import Link from "next/link";
import Camera from "@/components/Camera";
import { ArrowLeft, Hand } from "lucide-react";

export default function HandDetektorPage() {
  const [isDetecting, setIsDetecting] = useState(false);
  const [gestureResult, setGestureResult] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleResult = (result: string) => {
    setGestureResult(result);
    setShowResult(true);
    setIsDetecting(false);
  };

  const handleDetect = () => {
    setIsDetecting(true);
    setShowResult(false);
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      {/* HEADER */}
      <header className="flex items-center justify-between p-4 bg-sky-600 text-white shadow-md">
        <div className="flex items-center gap-2">
          <Hand size={24} />
          <h1 className="text-lg font-semibold">Deteksi Gerakan Tangan</h1>
        </div>
        <Link href="/" className="flex items-center gap-1 hover:underline text-sm">
          <ArrowLeft size={18} /> Kembali
        </Link>
      </header>

      {/* MAIN CONTENT */}
      <section className="flex-grow flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
          <h2 className="text-center text-lg font-semibold text-sky-700">
            🤟 Mulai Deteksi Gerakan
          </h2>

          {/* Kamera */}
          <div className="space-y-4">
            <Camera
              onResult={(res) => {
                handleResult(res);
              }}
            />
          </div>

          {/* Hasil Deteksi */}
          {showResult && (
            <div className="bg-gray-100 p-4 rounded-lg text-center shadow-inner">
              <p className="text-base text-gray-700 font-medium italic">
                Hasil Deteksi:{" "}
                <span className="font-bold text-sky-700">{gestureResult}</span>
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
