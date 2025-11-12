'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, PlayCircle } from 'lucide-react';

export default function AlfabetCover() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex flex-col items-center justify-between relative overflow-hidden">

      {/* Tombol Kembali */}
      <button
        onClick={() => router.back()}
        className="absolute top-4 left-4 flex items-center space-x-1 text-sky-700 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full shadow hover:bg-sky-100 transition text-sm font-medium"
      >
        <ArrowLeft size={16} />
        <span>Kembali</span>
      </button>

      {/* Konten Utama */}
      <main className="flex flex-col items-center text-center mt-20 px-6">
        <h1 className="text-3xl font-extrabold text-sky-700 drop-shadow mb-4">
          Tebak Alfabet
        </h1>

        <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-4">
          <Image
            src="/img/alfabet.jpg"
            alt="Alfabet BISINDO"
            fill
            className="rounded-2xl shadow-lg object-cover border-4 border-white"
          />
        </div>

        <p className="text-gray-700 text-base sm:text-lg mb-6 font-medium max-w-sm">
          Ayo tebak huruf-huruf dengan benar untuk belajar Bahasa Isyarat Alfabet BISINDO! 🤟
        </p>

        <button
          onClick={() => router.push('/games/alfabet/quiz')}
          className="flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-md hover:scale-105 hover:shadow-lg transition transform"
        >
          <PlayCircle size={22} />
          <span>Mulai Sekarang</span>
        </button>
      </main>

      {/* Footer */}
      <footer className="w-full text-center text-xs text-gray-500 py-4">
        © 2025 ISYARA — Belajar Bahasa Isyarat Menjadi Mudah 🤟
      </footer>
    </div>
  );
}
