'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// 🎥 Daftar soal sapaan
const soalSapaan = [
  { kata: 'Halo', video: '/video/kata-sapaan/halo.mp4' },
  { kata: 'Apa kabar', video: '/video/kata-sapaan/apa_kabar.mp4' },
  { kata: 'Selamat Pagi', video: '/video/kata-sapaan/selamat_pagi.mp4' },
  { kata: 'Selamat Siang', video: '/video/kata-sapaan/selamat_siang.mp4' },
  { kata: 'Selamat Sore', video: '/video/kata-sapaan/selamat_sore.mp4' },
  { kata: 'Selamat Malam', video: '/video/kata-sapaan/selamat_malam.mp4' },
  { kata: 'Selamat Datang', video: '/video/kata-sapaan/selamat_datang.mp4' },
  { kata: 'Selamat Jalan', video: '/video/kata-sapaan/selamat_jalan.mp4' },
  { kata: 'Selamat Tinggal', video: '/video/kata-sapaan/selamat_tinggal.mp4' },
];

// 🔀 Fungsi acak array
function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// 🔀 Fungsi acak pilihan
function acakPilihan(jawaban, semua) {
  const pilihan = new Set([jawaban]);
  while (pilihan.size < 3) {
    const random = semua[Math.floor(Math.random() * semua.length)].kata;
    pilihan.add(random);
  }
  return Array.from(pilihan).sort(() => Math.random() - 0.5);
}

export default function GameSapaanPage() {
  const [soalList, setSoalList] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [pilihan, setPilihan] = useState([]);

  // Inisialisasi soal
  useEffect(() => {
    setSoalList(shuffleArray(soalSapaan));
  }, []);

  // Set pilihan setiap soal
  useEffect(() => {
    if (soalList.length === 0 || !soalList[current]) return;
    const soal = soalList[current];
    const opsi = acakPilihan(soal.kata, soalSapaan);
    setPilihan(opsi);
    setSelected(null);
    setShowResult(false);
  }, [current, soalList]);

  // Simpan skor ke localStorage
  useEffect(() => {
    if (current === -1) {
      const bonus = score === soalSapaan.length * 10 ? 20 : 0;
      const total = score + bonus;
      const existing = parseInt(localStorage.getItem('totalPoin') || '0');
      localStorage.setItem('totalPoin', existing + total);
    }
  }, [current]);

  const handleJawab = (pil) => {
    if (selected !== null) return;
    setSelected(pil);
    setShowResult(true);
    if (pil === soalList[current].kata) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (current + 1 < soalList.length) setCurrent(current + 1);
    else setCurrent(-1);
  };

  // 🌟 Tampilan selesai
  if (current === -1) {
    const bonus = score === soalSapaan.length * 10 ? 20 : 0;
    const total = score + bonus;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-600">🎉 Selesai!</h1>
        <p className="text-lg">Skor: {score} + Bonus: {bonus}</p>
        <p className="text-xl font-semibold">Total: {total} poin</p>
        <Link
          href="/games"
          className="mt-4 inline-block bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition font-semibold"
        >
          ← Kembali ke Pilihan Game
        </Link>
      </div>
    );
  }

  if (soalList.length === 0 || !soalList[current]) {
    return <p className="text-center p-4">Memuat soal...</p>;
  }

  const soal = soalList[current];

  // 🌈 Tampilan utama game
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-blue-700 mb-2">💬 Game Kata Sapaan</h1>
      <p className="text-gray-600 mb-4">
        Soal ke <span className="font-semibold">{current + 1}</span> dari {soalList.length}
      </p>

      <div className="bg-white rounded-2xl shadow-lg p-4 w-full max-w-md text-center mb-6">
        <video
          src={soal.video}
          autoPlay
          controls
          muted
          className="w-full rounded-xl border border-blue-200 shadow"
        />
        <p className="mt-3 text-lg font-semibold text-gray-800">
          Apa arti dari isyarat ini?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
        {pilihan.map((pil) => (
          <button
            key={pil}
            onClick={() => handleJawab(pil)}
            className={`py-2 rounded-xl font-bold shadow transition-all duration-200 ${
              selected === pil
                ? pil === soal.kata
                  ? 'bg-green-500 text-white scale-105'
                  : 'bg-red-500 text-white scale-105'
                : 'bg-blue-100 hover:bg-blue-200'
            }`}
          >
            {pil}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="mt-6 text-center">
          <p className="text-lg font-medium">
            {selected === soal.kata ? '✅ Benar!' : `❌ Salah, jawaban: ${soal.kata}`}
          </p>
          <button
            onClick={handleNext}
            className="mt-3 px-6 py-2 bg-blue-500 text-white rounded-full font-bold shadow hover:bg-blue-600 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
