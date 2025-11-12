"use client";
import { useState, useEffect } from "react";

const banners = ["/baner.jpg", "/baner2.jpg", "/baner3.jpg"];

export default function Banner() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-xl mt-4 h-48 md:h-64 shadow">
      {banners.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Banner ${i}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
