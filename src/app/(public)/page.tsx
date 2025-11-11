import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24 space-y-6">
        <h1 className="text-5xl font-extrabold">Enter the Zone</h1>
        <p className="text-zinc-300 max-w-2xl">Discover exclusive 3D designs crafted for adult imagination. Print your fantasy.</p>
        <div className="flex gap-3">
          <Link href="/designers" className="px-4 py-2 rounded-2xl bg-[#C0004B] font-semibold">Start Selling</Link>
          <a href="#market" className="px-4 py-2 rounded-2xl border border-zinc-700">Explore</a>
        </div>
      </section>
      <section id="market" className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <h2 className="text-2xl font-bold">Marketplace</h2>
        <p className="text-zinc-400">Hook up products via Prisma and edge caching.</p>
      </section>
    </main>
  );
}
