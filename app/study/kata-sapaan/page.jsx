'use client';

import Link from 'next/link';

const sapaanList = [
  'Halo',
  'Apa kabar',
  'Selamat Pagi',
  'Selamat Siang',
  'Selamat Sore',
  'Selamat Malam',
  'Selamat Datang',
  'Selamat Jalan',
  'Selamat Tinggal',
];

export default function KataSapaanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex flex-col items-center p-6">
      {/* Tombol kembali */}
      <div className="w-full max-w-md">
        <Link
          href="/study"
          className="inline-block text-blue-600 font-semibold hover:underline mb-6"
        >
          ← Kembali ke Materi
        </Link>
      </div>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Kata Sapaan
      </h1>

      {/* Daftar kata sapaan */}
      <div className="w-full max-w-md flex flex-col gap-4 items-center">
        {sapaanList.map((sapaan, index) => {
          const link = `/study/kata-sapaan/${encodeURIComponent(
            sapaan.toLowerCase().replace(/\s/g, '-')
          )}`;
          return (
            <Link href={link} key={index} className="w-full">
              <button className="w-full bg-white py-3 px-6 rounded-2xl shadow-md text-lg font-semibold text-gray-700 hover:bg-blue-200 hover:shadow-lg transition">
                {sapaan}
              </button>
            </Link>
          );
        })}
      </div>

      <div className="flex-1" />
    </div>
  );
}
