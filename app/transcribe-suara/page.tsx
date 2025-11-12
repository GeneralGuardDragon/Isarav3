"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mic } from "lucide-react";

// Deklarasi agar TypeScript mengenal SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function TranscribeSuaraPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [fullTranscript, setFullTranscript] = useState("");
  const [sentences, setSentences] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const recognitionRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Mapping video huruf dan angka
  const signVideoMap: Record<string, string> = {
    A: "/signs/A.mp4",
    B: "/signs/B.mp4",
    C: "/signs/C.mp4",
    D: "/signs/D.mp4",
    E: "/signs/E.mp4",
    F: "/signs/F.mp4",
    G: "/signs/G.mp4",
    H: "/signs/H.mp4",
    I: "/signs/I.mp4",
    J: "/signs/J.mp4",
    K: "/signs/K.mp4",
    L: "/signs/L.mp4",
    M: "/signs/M.mp4",
    N: "/signs/N.mp4",
    O: "/signs/O.mp4",
    P: "/signs/P.mp4",
    Q: "/signs/Q.mp4",
    R: "/signs/R.mp4",
    S: "/signs/S.mp4",
    T: "/signs/T.mp4",
    U: "/signs/U.mp4",
    V: "/signs/V.mp4",
    W: "/signs/W.mp4",
    X: "/signs/X.mp4",
    Y: "/signs/Y.mp4",
    Z: "/signs/Z.mp4",
    "0": "/signs/0.mp4",
    "1": "/signs/1.mp4",
    "2": "/signs/2.mp4",
    "3": "/signs/3.mp4",
    "4": "/signs/4.mp4",
    "5": "/signs/5.mp4",
    "6": "/signs/6.mp4",
    "7": "/signs/7.mp4",
    "8": "/signs/8.mp4",
    "9": "/signs/9.mp4",
    "10": "/signs/10.mp4",
  };

  useEffect(() => {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      alert("Browser tidak mendukung Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setFullTranscript(result);

      const words = result.split(" ");
      const chunkSize = 10;
      const chunks: string[] = [];

      for (let i = 0; i < words.length; i += chunkSize) {
        const chunk = words.slice(i, i + chunkSize).join(" ").trim();
        if (chunk) chunks.push(chunk);
      }

      setSentences(chunks);
      setCurrentIndex(0);
      setCurrentCharIndex(0);
    };

    recognition.onerror = (event: any) => {
      alert("Terjadi kesalahan: " + event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const handleRecord = () => {
    if (recognitionRef.current) {
      setIsRecording(true);
      setFullTranscript("");
      setSentences([]);
      setCurrentIndex(0);
      recognitionRef.current.start();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setCurrentCharIndex(0);
    setFullTranscript("");
    setSentences([]);
  };

  const handleNext = () => {
    if (currentIndex < sentences.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      alert("✅ Transkripsi selesai! Anda bisa kembali ke beranda.");
      setSentences([]);
      setFullTranscript("");
      setCurrentIndex(0);
      setCurrentCharIndex(0);
    }
  };

  // Ambil huruf aktif dan video-nya
  const cleanText = fullTranscript.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const currentChar = cleanText[currentCharIndex];
  const videoSrc = currentChar ? signVideoMap[currentChar] : null;

  // Saat video selesai, ganti ke huruf berikutnya
  const handleVideoEnded = () => {
    if (currentCharIndex < cleanText.length - 1) {
      setCurrentCharIndex((prev) => prev + 1);
    } else {
      // Semua huruf sudah selesai
      console.log("Selesai menampilkan semua huruf.");
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentCharIndex]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 flex items-center space-x-3 shadow-md">
        <Link
          href="/"
          className="flex items-center space-x-1 text-white hover:text-indigo-100 transition"
        >
          <ArrowLeft size={22} />
          <span className="font-medium">Kembali</span>
        </Link>
        <div className="flex-1 text-center font-semibold text-lg">
          Transcribe Suara
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md mt-6 px-4 py-6 bg-white rounded-2xl shadow-lg space-y-6 mx-auto">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div
              className={`p-3 rounded-full ${
                isRecording ? "bg-red-100 animate-pulse" : "bg-indigo-100"
              }`}
            >
              <Mic
                className={`${
                  isRecording ? "text-red-500" : "text-indigo-600"
                } transition-colors`}
                size={32}
              />
            </div>
          </div>
          <h1 className="text-xl font-semibold text-indigo-700">
            🎤 Transcribe Suara
          </h1>
          <p className="text-gray-600 text-sm">
            Tekan tombol di bawah untuk mulai merekam suara dan ubah ke teks.
          </p>
        </div>

        {/* Tombol Rekam */}
        <div className="flex justify-center">
          <button
            onClick={handleRecord}
            className={`px-6 py-2 rounded-full font-semibold text-white transition duration-300 ${
              isRecording
                ? "bg-red-500 animate-pulse cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
            disabled={isRecording}
          >
            {isRecording ? "Merekam..." : "Mulai Rekaman"}
          </button>
        </div>

        {/* Hasil Transkripsi */}
        {fullTranscript && (
          <div className="text-center space-y-4">
            <p className="text-gray-700 font-medium italic">
              "{fullTranscript}"
            </p>

            {/* Video Gerakan Huruf */}
            <div className="flex justify-center mt-4">
              {videoSrc ? (
                <video
                  key={currentCharIndex}
                  ref={videoRef}
                  src={videoSrc}
                  autoPlay
                  muted
                  className="w-48 h-48 rounded-xl shadow-lg border border-gray-200"
                  onEnded={handleVideoEnded}
                />
              ) : (
                <div className="w-48 h-48 flex items-center justify-center bg-gray-100 text-gray-400 rounded-xl">
                  {currentChar || "-"}
                </div>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Menampilkan huruf:{" "}
              <span className="font-semibold text-indigo-600">
                {currentChar || "-"}
              </span>
            </p>
          </div>
        )}

        {/* Kontrol */}
        {sentences.length > 0 && (
          <div className="flex justify-between gap-4 mt-4">
            <button
              onClick={handleRestart}
              className="flex-1 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-lg"
            >
              🔁 Ulangi
            </button>

            <button
              onClick={handleNext}
              className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
            >
              {currentIndex < sentences.length - 1 ? "Next →" : "✓ Selesai"}
            </button>
          </div>
        )}
      </div>

      {/* Tombol bawah (mobile-friendly) */}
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
