"use client";

import Image from "next/image";
import Link from "next/link";

export default function MainButtons() {
  const buttons = [
    {
      icon: <Image src="/translate.png" alt="Translate Icon" width={60} height={60} />,
      label: "Translate Suara",
      color: "bg-teal-200",
      link: "/translate-suara",
    },
    {
      icon: <Image src="/transcribe.png" alt="Transcribe Icon" width={60} height={60} />,
      label: "Transcribe Suara",
      color: "bg-yellow-200",
      link: "/transcribe-suara",
    },
    {
      icon: <Image src="/mention.png" alt="Motion Icon" width={60} height={60} />,
      label: "Motion Gerakan",
      color: "bg-green-200",
      link: "/motiontangan",
    },
    {
      icon: <Image src="/games.png" alt="Games Icon" width={60} height={60} />,
      label: "Games",
      color: "bg-indigo-200",
      link: "/games",
    },
    {
      icon: <Image src="/study.png" alt="Study Icon" width={60} height={60} />,
      label: "Study",
      color: "bg-pink-200",
      link: "/study",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mt-6 place-items-center md:grid-cols-3 md:gap-6">
      {buttons.map((b, i) => (
        <Link
          key={i}
          href={b.link}
          className={`${
            b.label === "Study"
              ? "col-span-full flex justify-center md:col-span-1 md:col-start-2"
              : ""
          }`}
        >
          <div
            className={`${b.color} w-32 h-28 md:w-36 md:h-32 flex flex-col items-center justify-center rounded-2xl shadow-md hover:scale-105 transition-all duration-200`}
          >
            {b.icon}
            <span className="text-sm font-semibold mt-2 text-gray-700 text-center">
              {b.label}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
