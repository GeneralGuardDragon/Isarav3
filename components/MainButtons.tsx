"use client";

import Image from "next/image";
import { Camera, Gamepad2, Mic, Type, Book } from "lucide-react";
import Link from "next/link";


export default function MainButtons() {
  const buttons = [
    { icon: <Image src="/translate.png" alt="Mic Icon" width={30} height={30}/>, label: "Translate Suara", color: "bg-teal-200", link: "/translate-suara" },
    { icon: <Image src="/transcribe.png" alt="Mic Icon" width={30} height={30}/>, label: "Transcribe Suara", color: "bg-yellow-200", link: "/transcribe-suara" },
    { icon: <Image src="/mention.png" alt="Mic Icon" width={30} height={30}/>, label: "Motion Gerakan", color: "bg-green-200", link: "/motiontangan" },
    { icon: <Image src="/games.png" alt="Mic Icon" width={30} height={30}/>, label: "Games", color: "bg-indigo-200", link: "/games" },
    { icon: <Image src="/study.png" alt="Mic Icon" width={30} height={30}/>, label: "Study", color: "bg-pink-200", link: "/study" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mt-6 place-items-center md:grid-cols-3 md:gap-6">
      {buttons.map((b, i) => (
        <Link key={i} href={b.link}>
          <div
            className={`${b.color} w-36 h-30 flex flex-col items-center justify-center rounded-2xl shadow-md hover:scale-105 transition`}
          >
            {b.icon}
            <span className="text-sm font-semibold mt-2 text-gray-700">{b.label}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
