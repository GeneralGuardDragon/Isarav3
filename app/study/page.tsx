'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function StudyPage() {
  const studyItems = [
    { title: 'Alfabet', image: '/img/alfabet.jpg', link: '/study/alfabet' },
    { title: 'Kata Sapaan', image: '/img/kata-sapaan.jpg', link: '/study/kata-sapaan' },
    { title: 'Perkenalan', image: '/img/perkenalan.jpg', link: '/study/perkenalan' },
    { title: 'Hewan', image: '/img/hewan.jpg', link: '/study/hewan' },
    { title: 'Angka', image: '/img/angka.jpg', link: '/study/angka' },
    { title: 'Kata Sehari-hari', image: '/img/kata-sehari.jpg', link: '/study/kata-sehari' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white text-gray-800 flex flex-col">
      {/* Header */}
      <header className="w-full bg-gradient-to-r from-sky-600 to-blue-700 text-white py-3 px-4 shadow-md">
        <div className="flex items-center justify-between">
          {/* Tombol kembali */}
          <Link href="/" className="flex items-center space-x-2 hover:text-blue-100 transition">
            <ArrowLeft size={20} />
            <span className="font-medium text-sm md:text-base">Kembali</span>
          </Link>

          {/* Judul */}
          <h1 className="text-base md:text-lg font-bold text-center flex-1">📘 Materi Belajar</h1>
        </div>
      </header>

      {/* Konten utama */}
      <main className="flex-1 px-5 py-6">
        <h2 className="text-md md:text-lg font-semibold mb-3 text-gray-700">
          Pilih Materi
        </h2>

        {/* Grid daftar materi */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {studyItems.map((item, i) => (
            <Link
              key={i}
              href={item.link}
              className="bg-white p-3 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center group hover:scale-105"
            >
              <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-center text-sm md:text-base font-semibold mt-2 text-gray-800">
                {item.title}
              </p>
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
