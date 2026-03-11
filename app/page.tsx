import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Logo"
              width={80}
              height={16}
              priority
            />
          </div>
          <div className="hidden sm:flex items-center gap-8 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#features" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Features</a>
            <a href="#stats" className="hover:text-zinc-950 dark:hover:text-white transition-colors">About</a>
            <Link href="/projects" className="font-medium text-zinc-950 dark:text-white hover:opacity-70 transition-opacity">Projects</Link>
            <a href="#cta" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Contact</a>
          </div>
          <a
            href="#cta"
            className="text-sm font-medium px-4 py-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-80 transition-opacity"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400 mb-6 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700">
            New Release — Version 2.0
          </span>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight mb-6">
            Build faster,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">
              ship smarter.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The modern platform for building and deploying web applications. From idea to production in minutes, not days.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-medium hover:opacity-80 transition-opacity text-sm"
            >
              Start for free
            </a>
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-sm"
            >
              View Projects →
            </Link>
          </div>
        </div>

        {/* Hero Visual — mock code editor */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 overflow-hidden shadow-xl">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-4 text-xs text-zinc-400 font-mono">app/page.tsx</span>
            </div>
            <div className="p-6 font-mono text-sm text-zinc-600 dark:text-zinc-400 leading-7">
              <p><span className="text-blue-500">export default function</span> <span className="text-violet-500">Home</span>() {"{"}</p>
              <p className="pl-4"><span className="text-blue-500">return</span> (</p>
              <p className="pl-8 text-green-500">&lt;main&gt;</p>
              <p className="pl-12 text-zinc-400">&lt;h1&gt;Hello, World!&lt;/h1&gt;</p>
              <p className="pl-8 text-green-500">&lt;/main&gt;</p>
              <p className="pl-4">)</p>
              <p>{"}"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white mb-4">
              Everything you need
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
              A complete toolkit for modern web development — from design to deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors"
              >
                <div className="text-2xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-zinc-950 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 px-6 bg-zinc-950 dark:bg-zinc-900">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-32 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-zinc-950 dark:text-white mb-6 leading-tight">
            Ready to get started?
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-10 text-lg">
            Join thousands of developers building with our platform today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://vercel.com/new"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-medium hover:opacity-80 transition-opacity text-sm"
            >
              <Image className="dark:invert" src="/vercel.svg" alt="Vercel" width={14} height={14} />
              Deploy Now
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-sm"
            >
              Read Docs
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 dark:border-zinc-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
          <Image className="dark:invert" src="/next.svg" alt="Logo" width={70} height={14} />
          <p>© {new Date().getFullYear()} My App. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Built on Next.js 15 with Turbopack for near-instant hot reloading and optimized production builds.",
  },
  {
    icon: "🎨",
    title: "Beautiful UI",
    description: "Tailwind CSS v4 with dark mode out of the box. Pixel-perfect design with zero configuration.",
  },
  {
    icon: "🔒",
    title: "Secure by Default",
    description: "Authentication, CSRF protection, and environment variable handling baked in from day one.",
  },
  {
    icon: "🌍",
    title: "Global Edge Network",
    description: "Deploy to 100+ regions worldwide. Sub-100ms latency for users anywhere on the planet.",
  },
  {
    icon: "📦",
    title: "TypeScript Ready",
    description: "Full TypeScript support with strict mode enabled. Catch bugs before they hit production.",
  },
  {
    icon: "📈",
    title: "Built-in Analytics",
    description: "Real-time performance insights, error tracking, and user behavior analytics included.",
  },
];

const stats = [
  { value: "10M+", label: "Deployments" },
  { value: "200K+", label: "Developers" },
  { value: "99.9%", label: "Uptime" },
  { value: "< 100ms", label: "Avg. Latency" },
];
