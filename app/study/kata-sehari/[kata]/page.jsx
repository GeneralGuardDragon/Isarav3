'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useRef, useEffect } from 'react';

export default function DetailKataSehari() {
  const { kata } = useParams();
  const videoRef = useRef(null);

  const formatKata = kata.replace(/-/g, ' '); // ubah "terima-kasih" → "terima kasih"

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [kata]);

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
        href="/study/kata-sehari"
        className="self-start mb-4 text-blue-700 font-semibold hover:underline"
      >
        ← Kembali
      </Link>

      {/* Judul kata */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6 capitalize">
        {formatKata}
      </h1>

      {/* Video area */}
      <div className="w-full max-w-lg bg-white border border-blue-100 rounded-2xl shadow-md p-4 mb-8">
        <video
          ref={videoRef}
          src={`/video/kata-sehari/${kata}.mp4`}
          className="w-full rounded-lg"
          controls={false}
        />
      </div>

      {/* Tombol kontrol */}
      <div className="flex gap-6">
        <button
          onClick={handleStop}
          className="bg-blue-200 px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          ⏸️ Berhenti
        </button>
        <button
          onClick={handleReplay}
          className="bg-blue-200 px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-300 transition"
        >
          🔁 Ulangi
        </button>
      </div>
    </div>
  );
}
