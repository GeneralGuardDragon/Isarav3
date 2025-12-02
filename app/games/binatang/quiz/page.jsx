'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Soal berdasarkan video yang kamu berikan
const soalHewan = [
  { kata: 'Angsa', video: '/video/hewan/angsa.mp4' },
  { kata: 'Anjing', video: '/video/hewan/anjing.mp4' },
  { kata: 'Ayam', video: '/video/hewan/ayam.mp4' },
  { kata: 'Bebek', video: '/video/hewan/bebek.mp4' },
  { kata: 'Buaya', video: '/video/hewan/buaya.mp4' },
  { kata: 'Burung', video: '/video/hewan/burung.mp4' },
  { kata: 'Cacing', video: '/video/hewan/cacing.mp4' },
  { kata: 'Cicak', video: '/video/hewan/cicak.mp4' },
  { kata: 'Domba', video: '/video/hewan/domba.mp4' },
  { kata: 'Gajah', video: '/video/hewan/gajah.mp4' },
  { kata: 'Gurita', video: '/video/hewan/gurita.mp4' },
  { kata: 'Harimau', video: '/video/hewan/harimau.mp4' },
  { kata: 'Ikan', video: '/video/hewan/ikan.mp4' },
  { kata: 'Kambing', video: '/video/hewan/kambing.mp4' },
  { kata: 'Katak', video: '/video/hewan/katak.mp4' },
  { kata: 'Kelinci', video: '/video/hewan/kelinci.mp4' },
  { kata: 'Kupu-kupu', video: '/video/hewan/kupu-kupu.mp4' },
  { kata: 'Monyet', video: '/video/hewan/monyet.mp4' },
  { kata: 'Sapi', video: '/video/hewan/sapi.mp4' },
  { kata: 'Singa', video: '/video/hewan/singa.mp4' },
  { kata: 'Ular', video: '/video/hewan/ular.mp4' },
  { kata: 'Ulat', video: '/video/hewan/ulat.mp4' },
  { kata: 'Zebra', video: '/video/hewan/zebra.mp4' },
];

// Fungsi bantu
function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function acakPilihan(jawaban, semua) {
  const pilihan = new Set([jawaban]);
  while (pilihan.size < 3) {
    const random = semua[Math.floor(Math.random() * semua.length)].kata;
    pilihan.add(random);
  }
  return Array.from(pilihan).sort(() => Math.random() - 0.5);
}

export default function GameHewanPage() {
  const [soalList, setSoalList] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [pilihan, setPilihan] = useState([]);

  useEffect(() => {
    setSoalList(shuffleArray(soalHewan));
  }, []);

  useEffect(() => {
    if (soalList.length === 0 || current >= soalList.length) return;
    const soal = soalList[current];
    const opsi = acakPilihan(soal.kata, soalHewan);
    setPilihan(opsi);
    setSelected(null);
    setShowResult(false);
  }, [current, soalList]);

  useEffect(() => {
    if (current === -1) {
      const bonus = score === soalHewan.length * 10 ? 20 : 0;
      const total = score + bonus;
      const existing = parseInt(localStorage.getItem('totalPoin') || '0');
      localStorage.setItem('totalPoin', existing + total);
    }
  }, [current]);

  const handleJawab = (pil) => {
    if (selected !== null) return;
    setSelected(pil);
    setShowResult(true);
    if (pil === soalList[current]?.kata) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (current + 1 < soalList.length) setCurrent(current + 1);
    else setCurrent(-1);
  };

  if (current === -1) {
    const bonus = score === soalHewan.length * 10 ? 20 : 0;
    const total = score + bonus;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-yellow-100 to-white text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-600">🎉 Selesai!</h1>
        <p className="text-lg">Skor: {score} + Bonus: {bonus}</p>
        <p className="text-xl font-semibold">Total: {total} poin</p>
        <Link href="/games" className="mt-4 inline-block bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-yellow-600 transition font-semibold">
          ← Kembali ke Pilihan Game
        </Link>
      </div>
    );
  }

  if (soalList.length === 0 || !soalList[current]) {
    return <p className="text-center p-4">Memuat soal...</p>;
  }

  const soal = soalList[current];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-yellow-700 mb-2">🐾 Game Hewan</h1>
      <p className="text-gray-600 mb-4">
        Soal ke <span className="font-semibold">{current + 1}</span> dari {soalList.length}
      </p>

      <div className="bg-white rounded-2xl shadow-lg p-4 w-full max-w-md text-center mb-6">
        <video
          src={soal.video}
          autoPlay
          controls
          muted
          className="w-full rounded-xl border border-yellow-200 shadow"
        />
        <p className="mt-3 text-lg font-semibold text-gray-800">
          Apa nama hewan dalam isyarat ini?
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
                : 'bg-yellow-100 hover:bg-yellow-200'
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
            className="mt-3 px-6 py-2 bg-yellow-500 text-white rounded-full font-bold shadow hover:bg-yellow-600 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
