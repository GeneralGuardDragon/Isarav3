"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useRef, useEffect } from "react";

export default function AngkaDetail() {
  const { angka } = useParams();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [angka]);

  const handleStop = () => {
    videoRef.current?.pause();
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 flex flex-col items-center">
      {/* Tombol kembali */}
      <Link
        href="/study/angka"
        className="self-start mb-6 text-blue-700 font-semibold hover:underline"
      >
        ← Kembali ke Daftar Angka
      </Link>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Angka {angka}
      </h1>

      {/* Video Box */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-4 mb-8 border border-blue-100">
        <video
          ref={videoRef}
          src={`/video/angka/${angka}.mp4`}
          controls={false}
          className="w-full rounded-lg shadow"
        />
      </div>

      {/* Tombol Kontrol */}
      <div className="flex gap-6 justify-center">
        <button
          onClick={handleStop}
          className="bg-blue-200 hover:bg-blue-300 px-6 py-2 rounded-full shadow font-semibold text-gray-700 transition"
        >
          ⏸️ Berhenti
        </button>

        <button
          onClick={handleReplay}
          className="bg-green-200 hover:bg-green-300 px-6 py-2 rounded-full shadow font-semibold text-gray-700 transition"
        >
          🔁 Ulangi
        </button>
      </div>
    </div>
  );
}
