'use client';

import Link from 'next/link';

const kalimatList = [
  'Nama kamu siapa?',
  'Kamu dari mana?',
  'Perkenalkan nama aku',
  'Saya berasal dari',
  'Salam kenal',
  'Senang bertemu denganmu',
  'Boleh kita berteman?',
];

export default function PerkenalanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white p-6 flex flex-col">
      {/* Tombol kembali */}
      <Link
        href="/study"
        className="text-blue-600 font-semibold mb-6 hover:underline inline-block"
      >
        ← Kembali ke Daftar Materi
      </Link>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Perkenalan
      </h1>

      {/* Daftar kalimat */}
      <div className="flex flex-col gap-4 items-center">
        {kalimatList.map((kalimat, index) => {
          const link = `/study/perkenalan/${encodeURIComponent(
            kalimat
              .toLowerCase()
              .replace(/\s/g, '-')
              .replace(/\?/g, '')
          )}`;

          return (
            <Link href={link} key={index}>
              <button className="bg-white w-72 py-3 px-4 rounded-full shadow-md text-lg font-semibold hover:bg-blue-200 transition text-gray-800">
                {kalimat}
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
