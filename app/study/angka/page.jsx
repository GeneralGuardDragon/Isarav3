'use client';

import Link from 'next/link';

const angkaList = Array.from({ length: 10 }, (_, i) => i + 1);

export default function AngkaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      {/* Tombol kembali */}
      <Link
        href="/study"
        className="text-blue-600 font-semibold hover:underline inline-block mb-6"
      >
        ← Kembali ke Menu Belajar
      </Link>

      {/* Judul halaman */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Belajar Angka
      </h1>

      {/* Grid angka */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
        {angkaList.map((angka) => (
          <Link key={angka} href={`/study/angka/${angka}`}>
            <div className="bg-white rounded-2xl shadow-md p-4 w-32 h-36 flex flex-col items-center justify-center border border-blue-100 hover:shadow-lg hover:-translate-y-1 transition transform cursor-pointer">
              <img
                src={`/img/angka/${angka}.png`}
                alt={`Angka ${angka}`}
                className="w-20 h-20 object-contain mb-2"
              />
              <p className="text-lg font-semibold text-gray-700">{angka}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
