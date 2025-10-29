import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900">
      <header className="max-w-5xl mx-auto py-8 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/next.svg" alt="Logo" width={40} height={40} />
          <span className="font-semibold">ProductName</span>
        </div>
        <nav className="space-x-4">
          <Link href="#features" className="hover:underline">Features</Link>
          <Link href="#pricing" className="hover:underline">Pricing</Link>
          <Link href="#contact" className="hover:underline">Contact</Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20">
        <section className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Build fast landing pages with Next.js
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
            A short description of your product and the main value proposition.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup" className="rounded-full bg-black text-white px-6 py-3">Get started</Link>
            <a href="#features" className="rounded-full border px-6 py-3">Learn more</a>
          </div>
        </section>

        <section id="features" className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="p-6 bg-white/60 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Fast</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Built with Next.js and Tailwind CSS.</p>
          </div>
          <div className="p-6 bg-white/60 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Scalable</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Server-side rendering & static exports.</p>
          </div>
          <div className="p-6 bg-white/60 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Accessible</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Semantic HTML and responsive layout.</p>
          </div>
        </section>
      </main>
    </div>
  );
}