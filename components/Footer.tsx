export default function Footer() {
  return (
    <footer className="bg-gray-100 p-4 flex justify-around border-t">
      {["Beranda", "Layanan", "Kontak"].map((label, i) => (
        <button
          key={i}
          className="text-blue-600 font-medium hover:underline transition"
        >
          {label}
        </button>
      ))}
    </footer>
  );
}
