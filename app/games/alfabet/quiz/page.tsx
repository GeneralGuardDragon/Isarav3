"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const soalAlfabet = [
  { huruf: "A", video: "/video/alfabet/A.mp4" },
  { huruf: "B", video: "/video/alfabet/B.mp4" },
  { huruf: "C", video: "/video/alfabet/C.mp4" },
  { huruf: "D", video: "/video/alfabet/D.mp4" },
  { huruf: "E", video: "/video/alfabet/E.mp4" },
  { huruf: "F", video: "/video/alfabet/F.mp4" },
  { huruf: "G", video: "/video/alfabet/G.mp4" },
  { huruf: "H", video: "/video/alfabet/H.mp4" },
  { huruf: "I", video: "/video/alfabet/I.mp4" },
  { huruf: "J", video: "/video/alfabet/J.mp4" },
  { huruf: "K", video: "/video/alfabet/K.mp4" },
  { huruf: "L", video: "/video/alfabet/L.mp4" },
  { huruf: "M", video: "/video/alfabet/M.mp4" },
  { huruf: "N", video: "/video/alfabet/N.mp4" },
  { huruf: "O", video: "/video/alfabet/O.mp4" },
  { huruf: "P", video: "/video/alfabet/P.mp4" },
  { huruf: "Q", video: "/video/alfabet/Q.mp4" },
  { huruf: "R", video: "/video/alfabet/R.mp4" },
  { huruf: "S", video: "/video/alfabet/S.mp4" },
  { huruf: "T", video: "/video/alfabet/T.mp4" },
  { huruf: "U", video: "/video/alfabet/U.mp4" },
  { huruf: "V", video: "/video/alfabet/V.mp4" },
  { huruf: "W", video: "/video/alfabet/W.mp4" },
  { huruf: "X", video: "/video/alfabet/X.mp4" },
  { huruf: "Y", video: "/video/alfabet/Y.mp4" },
  { huruf: "Z", video: "/video/alfabet/Z.mp4" },
];

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

function acakPilihan(jawaban: string, semua: typeof soalAlfabet): string[] {
  const pilihan = new Set([jawaban]);
  while (pilihan.size < 3) {
    const random = semua[Math.floor(Math.random() * semua.length)].huruf;
    pilihan.add(random);
  }
  return Array.from(pilihan).sort(() => Math.random() - 0.5);
}

export default function GameAlfabetPage() {
  const [soalList, setSoalList] = useState<typeof soalAlfabet>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [pilihan, setPilihan] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setSoalList(shuffleArray(soalAlfabet));
  }, []);

  useEffect(() => {
    // pastikan daftar soal sudah ada dan indeks valid
    if (
      soalList.length === 0 ||
      current < 0 ||
      current >= soalList.length ||
      !soalList[current]
    )
      return;

    const soal = soalList[current];
    setPilihan(acakPilihan(soal.huruf, soalAlfabet));
    setSelected(null);
    setShowResult(false);
  }, [current, soalList]);

  const handleJawab = (huruf: string) => {
    if (selected !== null) return;
    setSelected(huruf);
    setShowResult(true);
    if (huruf === soalList[current].huruf) setScore((s) => s + 10);
  };

  const handleNext = () => {
    if (current + 1 < soalList.length) setCurrent((c) => c + 1);
    else setCurrent(-1);
  };

  // 🏁 Selesai
  if (current === -1) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-3xl font-extrabold text-green-700 mb-3">
          🎉 Selesai!
        </h1>
        <p className="text-lg font-semibold text-sky-700 mb-1">
          Skor Akhir: {score}
        </p>
        <Link
          href="/games"
          className="mt-4 px-5 py-2 bg-sky-600 text-white rounded-full font-semibold hover:bg-sky-700 transition"
        >
          ← Kembali ke Pilihan Game
        </Link>
        <footer className="text-xs text-gray-500 mt-6">
          © 2025 ISYARA — Belajar Bahasa Isyarat Menjadi Mudah 🤟
        </footer>
      </div>
    );
  }

  if (soalList.length === 0)
    return <p className="text-center py-10 text-gray-500">Memuat soal...</p>;

  const soal = soalList[current];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex flex-col items-center relative overflow-hidden pb-10">
      {/* Tombol Kembali */}
      <button
        onClick={() => router.back()}
        className="absolute top-4 left-4 flex items-center space-x-1 text-sky-700 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full shadow hover:bg-sky-100 transition text-sm font-medium"
      >
        <ArrowLeft size={16} />
        <span>Kembali</span>
      </button>

      {/* Judul */}
      <h1 className="text-3xl font-extrabold text-sky-700 mt-16 mb-2 text-center">
        Tebak Huruf Alfabet
      </h1>
      <p className="text-sm text-gray-600 mb-6 text-center">
        Soal ke {current + 1} dari {soalList.length}
      </p>

      {/* Video */}
      <div className="bg-white shadow-lg rounded-2xl p-4 w-80 text-center">
        <video
          key={soal.video + current}
          src={soal.video}
          autoPlay
          muted
          className="w-full rounded-lg shadow-md mb-3"
          onEnded={() => {
            if (selected !== null && selected === soal.huruf) {
              setTimeout(() => handleNext(), 1000);
            }
          }}
        />
        <p className="text-gray-800 font-semibold text-base">
          Huruf apa ini?
        </p>
      </div>

      {/* Pilihan Jawaban */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {pilihan.map((pil) => (
          <button
            key={pil}
            onClick={() => handleJawab(pil)}
            className={`px-5 py-2 rounded-xl font-bold text-lg shadow transition transform ${
              selected === pil
                ? pil === soal.huruf
                  ? "bg-green-500 text-white scale-105"
                  : "bg-red-500 text-white scale-95"
                : "bg-sky-100 text-sky-800 hover:bg-sky-200"
            }`}
          >
            {pil}
          </button>
        ))}
      </div>

      {/* Feedback */}
      {showResult && (
        <div className="text-center mt-4 space-y-2">
          <p className="text-lg font-medium">
            {selected === soal.huruf
              ? "✅ Benar!"
              : `❌ Salah, jawabannya: ${soal.huruf}`}
          </p>
          <button
            onClick={handleNext}
            className="px-5 py-2 bg-sky-600 text-white rounded-full font-semibold hover:bg-sky-700 transition"
          >
            Next
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="absolute bottom-3 text-xs text-gray-500">
        © 2025 ISYARA — Belajar Bahasa Isyarat Menjadi Mudah 🤟
      </footer>
    </div>
  );
}
