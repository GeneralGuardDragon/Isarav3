'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const letters = [
  'A', 'B', 'C', 'D', 'E', 'F',
  'G', 'H', 'I', 'J', 'K', 'L',
  'M', 'N', 'O', 'P', 'Q', 'R',
  'S', 'T', 'U', 'V', 'W', 'X',
  'Y', 'Z'
];

export default function AlfabetPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white text-gray-800 flex flex-col">
      {/* Header */}
      <header className="w-full bg-gradient-to-r from-sky-600 to-blue-700 text-white py-3 px-4 shadow-md flex items-center justify-between">
        <Link href="/study" className="flex items-center space-x-2 hover:text-blue-100 transition">
          <ArrowLeft size={20} />
          <span className="font-medium text-sm md:text-base">Kembali</span>
        </Link>
        <h1 className="text-base md:text-lg font-bold text-center flex-1">📘 Alfabet BISINDO</h1>
      </header>

      {/* Konten utama */}
      <main className="flex-1 px-5 py-6">
        <h2 className="text-md md:text-lg font-semibold mb-4 text-gray-700 text-center">
          Pilih Huruf untuk Belajar Isyaratnya 🤟
        </h2>

        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-4 justify-items-center">
          {letters.map(letter => (
            <Link key={letter} href={`/study/alfabet/${letter}`}>
              <div className="bg-white rounded-2xl shadow-md p-3 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-all cursor-pointer">
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-gray-50">
                  <Image
                    src={`/img/alfabet/${letter}.png`}
                    alt={`Huruf ${letter}`}
                    fill
                    className="object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-center mt-2 font-semibold text-gray-800 text-lg">{letter}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-3 text-center text-xs text-gray-500 bg-white border-t">
        © 2025 ISYARA — Belajar Bahasa Isyarat Menjadi Mudah 🤟
      </footer>
    </div>
  );
}
