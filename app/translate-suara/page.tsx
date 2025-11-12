"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mic } from "lucide-react";

// 🔧 Tambahkan deklarasi global agar TypeScript tahu tipe-nya
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function TranslateSuaraPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [resultText, setResultText] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      alert("❌ Browser Anda tidak mendukung Speech Recognition");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      setResultText(transcript);
      setShowResult(true);
      handleVideoSelection(transcript);
    };

    recognition.onerror = (event: any) => {
      alert("Terjadi kesalahan saat merekam suara: " + event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const handleRecord = () => {
    if (recognitionRef.current) {
      setResultText("");
      setShowResult(false);
      setVideoSrc(null);
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  const handleVideoSelection = (text: string) => {
    if (text.includes("apa kabar")) {
      setVideoSrc("/video/isyarat-apa-kabar.mp4");
    } else if (text.includes("selamat datang")) {
      setVideoSrc("/video/isyarat-selamat-datang.mp4");
    } else if (text.includes("halo") || text.includes("hallo")) {
      setVideoSrc("/video/isyarat-halo.mp4");
    } else if (text.includes("terima kasih")) {
      setVideoSrc("/video/isyarat-terima-kasih.mp4");
    } else {
      setVideoSrc(null);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white p-4 flex items-center space-x-3 shadow-md">
        <Link
          href="/"
          className="flex items-center space-x-1 text-white hover:text-sky-100 transition"
        >
          <ArrowLeft size={22} />
          <span className="font-medium">Kembali</span>
        </Link>
        <div className="flex-1 text-center font-semibold text-lg">
          Translate Suara
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-md mt-6 px-4 py-6 bg-white rounded-2xl shadow-lg space-y-6 mx-auto">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div
              className={`p-3 rounded-full ${
                isRecording ? "bg-red-100 animate-pulse" : "bg-blue-100"
              }`}
            >
              <Mic
                className={`${
                  isRecording ? "text-red-500" : "text-blue-600"
                } transition-colors`}
                size={32}
              />
            </div>
          </div>
          <h1 className="text-xl font-semibold text-sky-700">
            🗣️ Translate Suara ke Isyarat
          </h1>
          <p className="text-gray-600 text-sm">
            Tekan tombol di bawah untuk mulai merekam suara Anda.
          </p>
        </div>

        {/* Tombol Rekam */}
        <div className="flex justify-center">
          <button
            onClick={handleRecord}
            className={`px-6 py-2 rounded-full font-semibold text-white transition duration-300 ${
              isRecording
                ? "bg-red-500 animate-pulse cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isRecording}
          >
            {isRecording ? "Merekam..." : "Mulai Rekaman"}
          </button>
        </div>

        {/* Hasil */}
        {showResult && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-gray-100 p-4 rounded-lg text-center shadow-inner">
              <p className="text-base text-gray-700 font-medium italic">
                “{resultText}”
              </p>
            </div>

            {videoSrc ? (
              <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-md">
                <video
                  src={videoSrc}
                  autoPlay
                  muted
                  controls
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center italic">
                ❕ Tidak ada video isyarat yang cocok.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Tombol bawah (mobile only) */}
      <div className="my-8 md:hidden">
        <Link href="/">
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
            ← Kembali ke Beranda
          </button>
        </Link>
      </div>
    </main>
  );
}
