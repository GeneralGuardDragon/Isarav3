'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useRef, useEffect } from 'react';

export default function SapaanDetail() {
  const { sapaan } = useParams();
  const videoRef = useRef(null);

  const videoFile = sapaan.replace(/-/g, '_') + '.mp4'; // contoh: "selamat_pagi.mp4"

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [sapaan]);

  const handleStop = () => {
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
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex flex-col items-center p-6">
      {/* Tombol kembali */}
      <div className="w-full max-w-lg">
        <Link
          href="/study/kata-sapaan"
          className="inline-block text-blue-600 font-semibold hover:underline mb-6"
        >
          ← Kembali ke Daftar Sapaan
        </Link>
      </div>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6 capitalize text-center">
        {sapaan.replace(/-/g, ' ')}
      </h1>

      {/* Video */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-4 mb-6">
        <video
          ref={videoRef}
          src={`/video/kata-sapaan/${videoFile}`}
          controls={false}
          className="w-full rounded-lg shadow"
        />
      </div>

      {/* Tombol kontrol */}
      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={handleStop}
          className="bg-blue-200 text-gray-800 px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          ⏸️ Berhenti
        </button>
        <button
          onClick={handlePlay}
          className="bg-blue-200 text-gray-800 px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          ▶️ Lanjut
        </button>
        <button
          onClick={handleReplay}
          className="bg-blue-200 text-gray-800 px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          🔁 Ulangi
        </button>
      </div>
    </div>
  );
}
