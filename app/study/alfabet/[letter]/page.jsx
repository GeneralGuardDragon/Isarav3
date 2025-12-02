'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useRef, useEffect } from 'react';

export default function HurufDetail() {
  const { letter } = useParams();
  const videoRef = useRef(null);

  // Putar otomatis setiap kali huruf berubah
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [letter]);

  const handlePause = () => {
    if (videoRef.current) videoRef.current.pause();
  };

  const handlePlay = () => {
    if (videoRef.current) videoRef.current.play();
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center p-6">
      {/* Tombol kembali */}
      <Link
        href="/study/alfabet"
        className="self-start mb-6 text-blue-600 font-semibold hover:underline"
      >
        ← Kembali ke Daftar Huruf
      </Link>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Huruf {letter?.toUpperCase()}
      </h1>

      {/* Card Video */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-4 text-center">
        <video
          ref={videoRef}
          src={`/video/alfabet/${letter?.toUpperCase()}.mp4`}
          controls={false}
          className="w-full rounded-lg shadow-sm"
        />
        <p className="mt-3 text-gray-600 font-medium">
          Pelajari bentuk isyarat untuk huruf {letter?.toUpperCase()}.
        </p>
      </div>

      {/* Tombol Kontrol */}
      <div className="flex gap-4 mt-6 flex-wrap justify-center">
        <button
          onClick={handlePause}
          className="bg-blue-200 text-blue-800 px-5 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          ⏸️ Berhenti
        </button>

        <button
          onClick={handlePlay}
          className="bg-blue-200 text-blue-800 px-5 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          ▶️ Lanjut
        </button>

        <button
          onClick={handleReplay}
          className="bg-blue-200 text-blue-800 px-5 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          🔁 Ulangi
        </button>
      </div>
    </div>
  );
}
