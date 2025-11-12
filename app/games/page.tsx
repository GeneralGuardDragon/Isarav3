'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

const daftarGame = [
  { title: 'Tebak Alfabet', image: '/img/alfabet.jpg', path: '/games/alfabet' },
  { title: 'Kata Sapaan', image: '/img/kata-sapaan.jpg', path: '/games/kata-sapaan' },
  { title: 'Perkenalan', image: '/img/perkenalan.jpg', path: '/games/perkenalan' },
  { title: 'Hewan', image: '/img/hewan.jpg', path: '/games/binatang' },
  { title: 'Angka', image: '/img/angka.jpg', path: '/games/angka' },
  { title: 'Kata Sehari-hari', image: '/img/kata-sehari.jpg', path: '/games/sehari-hari' },
];

export default function GamesPage() {
  const router = useRouter();
  const [totalPoin, setTotalPoin] = useState(0);

  useEffect(() => {
    const updateScore = () => {
      const poin = parseInt(localStorage.getItem('totalPoin') || '0');
      setTotalPoin(poin);
    };

    updateScore();
    window.addEventListener('focus', updateScore);
    return () => window.removeEventListener('focus', updateScore);
  }, []);


  const resetSkor = () => {
    if (confirm('Yakin ingin mereset semua skor?')) {
      localStorage.setItem('totalPoin', '0');
      localStorage.setItem('leaderboard', '[]');
      setTotalPoin(0);
    }
  };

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

          {/* Poin + Reset */}
          <div className="flex items-center space-x-2">
            <div className="bg-white text-blue-700 font-semibold rounded-full px-3 py-0.5 text-xs shadow">
              🏆 {totalPoin}
            </div>
            <button
              onClick={resetSkor}
              className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 text-white px-2 py-0.5 rounded-full text-xs transition"
              title="Reset skor"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Judul pindah ke bawah agar rapi di mobile */}
        <div className="text-center mt-2">
          <h1 className="text-base md:text-lg font-bold">🎮 Pilih Game</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-5 py-6">
        <h2 className="text-md md:text-lg font-semibold mb-3 text-gray-700">
          Kategori Game
        </h2>

        {/* Grid Game Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {daftarGame.map((game, i) => (
            <button
              key={i}
              onClick={() => router.push(game.path)}
              className="bg-white p-3 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center group hover:scale-105"
            >
              <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-xl overflow-hidden">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-center text-sm md:text-base font-semibold mt-2 text-gray-800">
                {game.title}
              </p>
            </button>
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
