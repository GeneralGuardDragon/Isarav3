'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// ✅ Data soal alfabet
const soalAlfabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((huruf) => ({
  huruf,
  video: `/video/alfabet/${huruf}.mp4`,
}));

// ✅ Fungsi acak array
function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

// ✅ Fungsi acak pilihan
function acakPilihan(jawaban, semua) {
  const pilihan = new Set([jawaban]);
  while (pilihan.size < 3) {
    const random = semua[Math.floor(Math.random() * semua.length)].huruf;
    pilihan.add(random);
  }
  return Array.from(pilihan).sort(() => Math.random() - 0.5);
}

export default function GameAlfabetPage() {
  const [soalList, setSoalList] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [pilihan, setPilihan] = useState([]);

  // ✅ Acak urutan soal
  useEffect(() => {
    setSoalList(shuffleArray(soalAlfabet));
  }, []);

  // ✅ Set pilihan setiap kali soal berubah
  useEffect(() => {
    if (!soalList.length || current === -1 || !soalList[current]) return;
    const soal = soalList[current];
    const opsi = acakPilihan(soal.huruf, soalAlfabet);
    setPilihan(opsi);
    setSelected(null);
    setShowResult(false);
  }, [current, soalList]);

  // ✅ Simpan skor ke localStorage setelah selesai
  useEffect(() => {
    if (current !== -1) return;

    const bonus = score === soalAlfabet.length * 10 ? 20 : 0;
    const total = score + bonus;

    const existing = parseInt(localStorage.getItem('totalPoin') || '0');
    localStorage.setItem('totalPoin', existing + total);

    const nama = localStorage.getItem('username') || 'Guest';
    let leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    const existingIndex = leaderboard.findIndex((item) => item.nama === nama);

    if (existingIndex !== -1) {
      if (leaderboard[existingIndex].poin < total) {
        leaderboard[existingIndex].poin = total;
      }
    } else {
      leaderboard.push({ nama, poin: total });
    }

    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
  }, [current]);

  // ✅ Fungsi ketika jawab
  const handleJawab = (pil) => {
    if (selected !== null || current === -1) return;
    setSelected(pil);
    setShowResult(true);
    if (pil === soalList[current].huruf) {
      setScore((s) => s + 10);
    }
  };

  // ✅ Fungsi ke soal berikut
  const handleNext = () => {
    if (current + 1 < soalList.length) {
      setCurrent((c) => c + 1);
    } else {
      setCurrent(-1);
    }
  };

  // ✅ Tampilan hasil akhir
  if (current === -1) {
    const bonus = score === soalAlfabet.length * 10 ? 20 : 0;
    const total = score + bonus;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-100 to-white p-6 text-center">
        <h1 className="text-3xl font-extrabold text-green-700 mb-4">🎉 Selesai!</h1>
        <p className="text-lg font-medium text-gray-700">
          Skor: {score} + Bonus: {bonus}
        </p>
        <p className="text-xl font-bold text-sky-700 mt-2">
          Total: {total} poin
        </p>
        <Link
          href="/games"
          className="inline-block mt-6 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-3 rounded-full font-bold shadow hover:scale-105 transition"
        >
          ← Kembali ke Pilihan Game
        </Link>
      </div>
    );
  }

  // ✅ Loading state
  if (soalList.length === 0 || !soalList[current])
    return <p className="text-center p-4 text-gray-600">Memuat soal...</p>;

  const soal = soalList[current];

  // ✅ Tampilan utama
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex flex-col items-center p-6 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-sky-700 text-center drop-shadow">
        🎮 Game Alfabet BISINDO
      </h1>
      <p className="text-gray-600 font-medium text-center">
        Soal ke <span className="font-bold text-sky-700">{current + 1}</span> dari {soalList.length}
      </p>

      <div className="bg-white shadow-lg rounded-2xl p-4 text-center w-full max-w-sm">
        <video
          src={soal.video}
          autoPlay
          muted
          controls
          className="w-full rounded-xl shadow-md border border-gray-200"
        />
        <p className="mt-3 font-semibold text-gray-800 text-lg">Huruf apa ini?</p>
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-sm w-full">
        {pilihan.map((pil) => (
          <button
            key={pil}
            onClick={() => handleJawab(pil)}
            className={`p-3 rounded-xl font-bold text-lg shadow transition transform ${
              selected === pil
                ? pil === soal.huruf
                  ? 'bg-green-500 text-white scale-105'
                  : 'bg-red-500 text-white scale-95'
                : 'bg-blue-100 hover:bg-blue-200 hover:scale-105'
            }`}
          >
            {pil}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="text-center mt-2">
          <p className="text-lg font-medium">
            {selected === soal.huruf
              ? '✅ Benar!'
              : `❌ Salah, jawaban yang benar adalah ${soal.huruf}`}
          </p>
          <button
            onClick={handleNext}
            className="mt-3 px-6 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-full font-semibold shadow hover:scale-105 transition"
          >
            Lanjut →
          </button>
        </div>
      )}
    </div>
  );
}
