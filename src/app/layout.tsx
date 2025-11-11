import "./globals.css";
export const metadata = { title: "PrintX Zone", description: "Exclusive 3D designs for adult imagination" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-black">
      <body className="text-zinc-100">{children}</body>
    </html>
  );
}
