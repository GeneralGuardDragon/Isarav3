"use client";

import Header from "@/components/Header";
import Banner from "@/components/Banner";
import MainButtons from "@/components/MainButtons";
import BottomNav from "@/components/BottomNav";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      {/* Header tetap di atas */}
      <Header />

      {/* Tambahkan padding top agar tidak ketutupan header */}
      <div className="flex-1 flex flex-col items-center justify-start pt-20 pb-20 md:pb-0">
        <div className="w-full max-w-5xl px-4">
          <Banner />
          <MainButtons />
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
