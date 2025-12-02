'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useRef, useEffect } from 'react';

export default function KalimatDetail() {
  const { kalimat } = useParams();
  const videoRef = useRef(null);

  // Buat nama file video berdasarkan nama rute
  const videoFile = kalimat.replace(/-/g, '_') + '.mp4';

  // Mainkan ulang video setiap kali kalimat berubah
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [kalimat]);

  const handleStop = () => videoRef.current?.pause();

  const handlePlay = () => videoRef.current?.play();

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
        href="/study/perkenalan"
        className="self-start mb-6 text-blue-600 font-semibold hover:underline"
      >
        ← Kembali ke Daftar
      </Link>

      {/* Judul kalimat */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6 capitalize">
        {kalimat.replace(/-/g, ' ')}
      </h1>

      {/* Video container */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-4 mb-8 border border-blue-100">
        <video
          ref={videoRef}
          src={`/video/perkenalan/${videoFile}`}
          controls={false}
          muted
          className="w-full rounded-xl"
        />
      </div>

      {/* Tombol kontrol */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={handleStop}
          className="bg-blue-200 hover:bg-blue-300 px-6 py-2 rounded-full shadow font-semibold transition"
        >
          ⏸️ Berhenti
        </button>

        <button
          onClick={handlePlay}
          className="bg-blue-200 hover:bg-blue-300 px-6 py-2 rounded-full shadow font-semibold transition"
        >
          ▶️ Lanjut
        </button>

        <button
          onClick={handleReplay}
          className="bg-blue-200 hover:bg-blue-300 px-6 py-2 rounded-full shadow font-semibold transition"
        >
          🔁 Ulangi
        </button>
      </div>
    </div>
  );
}
