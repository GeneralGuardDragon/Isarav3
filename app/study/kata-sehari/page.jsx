'use client';

import Link from 'next/link';

const kataList = [
  'Terima Kasih',
  'Tolong',
  'Sama-sama',
  'Maaf',
  'Ya',
  'Tidak',
  'Mau',
  'Tidak Mau',
  'Suka',
];

export default function KataSehariPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      {/* Tombol kembali */}
      <Link
        href="/study"
        className="text-blue-700 font-semibold hover:underline inline-block mb-6"
      >
        ← Kembali ke Daftar Materi
      </Link>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Kata Sehari-hari
      </h1>

      {/* Daftar kata */}
      <div className="flex justify-center">
        <div className="flex flex-col gap-4 w-full max-w-sm">
          {kataList.map((kata, index) => (
            <Link
              key={index}
              href={`/study/kata-sehari/${encodeURIComponent(
                kata.toLowerCase().replace(/\s+/g, '-')
              )}`}
            >
              <button className="bg-white w-full py-3 rounded-full shadow-md text-lg font-semibold text-gray-800 hover:bg-blue-100 hover:scale-[1.02] transition transform duration-150">
                {kata}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
