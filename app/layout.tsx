import "./globals.css";

export const metadata = {
  title: "Isara",
  description: "Aplikasi Next.js Responsive Desktop & Mobile",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
