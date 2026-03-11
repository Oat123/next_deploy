import Link from "next/link";
import { notFound } from "next/navigation";

// ข้อมูล mock (ในโปรเจกต์จริงดึงจาก DB/API ด้วย id)
const projects: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    tech: string[];
    status: string;
    detail: string;
    highlights: string[];
  }
> = {
  "1": {
    title: "E-Commerce Platform",
    category: "Web App",
    description: "Full-stack online store with payment integration and real-time inventory tracking.",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    status: "Live",
    detail:
      "ระบบ E-Commerce ที่พัฒนาด้วย Next.js App Router รองรับ Server Components และ Streaming สำหรับประสิทธิภาพสูงสุด มีระบบชำระเงินผ่าน Stripe พร้อม webhook handling และ inventory management แบบ real-time",
    highlights: ["99.9% uptime SLA", "รองรับ 10,000+ transactions/วัน", "ลด load time 60% ด้วย ISR", "PCI-DSS compliant"],
  },
  "2": {
    title: "AI Chat Assistant",
    category: "AI / ML",
    description: "Conversational AI powered by large language models with context-aware responses.",
    tech: ["Python", "FastAPI", "Claude API"],
    status: "Live",
    detail:
      "ระบบ chatbot ที่ใช้ Claude API จาก Anthropic เป็น backbone มีการจัดการ conversation history, streaming responses, และ context window management ฝั่ง backend พัฒนาด้วย FastAPI และ async Python",
    highlights: ["Response time < 500ms", "รองรับ 50+ ภาษา", "Context window 200K tokens", "99% uptime"],
  },
  "3": {
    title: "Analytics Dashboard",
    category: "Dashboard",
    description: "Real-time data visualization with interactive charts and exportable reports.",
    tech: ["React", "D3.js", "Node.js"],
    status: "Beta",
    detail:
      "Dashboard สำหรับวิเคราะห์ข้อมูลแบบ real-time ด้วย WebSocket connection มีกราฟหลากหลายรูปแบบสร้างด้วย D3.js, ฟีเจอร์ drill-down, filter, และ export รายงานเป็น PDF/Excel",
    highlights: ["Real-time data via WebSocket", "20+ chart types", "Export PDF/Excel/CSV", "Custom date ranges"],
  },
  "4": {
    title: "Mobile Banking App",
    category: "Mobile",
    description: "Secure banking application with biometric auth and instant transfers.",
    tech: ["React Native", "Expo", "Go"],
    status: "Development",
    detail:
      "แอปธนาคารมือถือที่พัฒนาด้วย React Native รองรับทั้ง iOS และ Android มีระบบ biometric authentication, การโอนเงินแบบ instant, QR payment, และ notification แบบ real-time",
    highlights: ["Biometric auth (Face ID/Fingerprint)", "Instant transfer < 3 วินาที", "End-to-end encryption", "PCI-DSS Level 1"],
  },
  "5": {
    title: "DevOps Pipeline",
    category: "Infrastructure",
    description: "Automated CI/CD pipeline with containerization and cloud deployment.",
    tech: ["Docker", "Kubernetes", "GitHub Actions"],
    status: "Live",
    detail:
      "Pipeline CI/CD อัตโนมัติสำหรับ deploy microservices ขึ้น Kubernetes cluster ใน AWS มีระบบ canary deployment, auto rollback เมื่อพบ error, และ monitoring ด้วย Prometheus + Grafana",
    highlights: ["Deploy time < 5 นาที", "Auto rollback เมื่อ error rate > 1%", "Blue/Green + Canary deployment", "99.99% availability"],
  },
  "6": {
    title: "Design System",
    category: "UI/UX",
    description: "Component library with Storybook documentation and accessibility standards.",
    tech: ["Figma", "React", "Tailwind CSS"],
    status: "Beta",
    detail:
      "Design system ครบวงจรที่มีทั้ง Figma components และ React component library มีเอกสารผ่าน Storybook, unit tests, accessibility audit ผ่าน WCAG 2.1 AA, และ dark mode รองรับทุก component",
    highlights: ["50+ React components", "WCAG 2.1 AA compliant", "Dark mode built-in", "100% test coverage"],
  },
};

const statusColor: Record<string, string> = {
  Live: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Beta: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Development: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
};

// Next.js 15: params ต้องเป็น Promise
export default async function ProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ title?: string; category?: string }>;
}) {
  const { id } = await params;
  const { title, category } = await searchParams;

  const project = projects[id];

  // ถ้าไม่มีข้อมูล project นี้ → 404
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            ← Home
          </Link>
          <span className="text-zinc-300 dark:text-zinc-600">/</span>
          <Link
            href="/projects"
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            Projects
          </Link>
          <span className="text-zinc-300 dark:text-zinc-600">/</span>
          <span className="text-sm font-medium text-zinc-950 dark:text-white truncate">
            {title ?? project.title}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Query params info box */}
        <div className="mb-8 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <p className="font-semibold text-zinc-700 dark:text-zinc-300 mb-2 font-sans text-sm">
            ค่าที่รับมาจาก URL (searchParams)
          </p>
          <p>
            <span className="text-blue-500">id</span> = <span className="text-green-500">&quot;{id}&quot;</span>
            {" "}← dynamic route param
          </p>
          {title && (
            <p>
              <span className="text-blue-500">title</span> = <span className="text-green-500">&quot;{title}&quot;</span>
              {" "}← query string
            </p>
          )}
          {category && (
            <p>
              <span className="text-blue-500">category</span> = <span className="text-green-500">&quot;{category}&quot;</span>
              {" "}← query string
            </p>
          )}
        </div>

        {/* Project Header */}
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
              {project.category}
            </p>
            <h1 className="text-4xl font-bold text-zinc-950 dark:text-white">{project.title}</h1>
          </div>
          <span className={`text-sm font-medium px-4 py-1.5 rounded-full ${statusColor[project.status]}`}>
            {project.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed mb-10">
          {project.detail}
        </p>

        {/* Highlights */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white mb-4">Highlights</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
              >
                <span className="text-green-500 mt-0.5">✓</span>
                <span className="text-sm text-zinc-700 dark:text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
        >
          ← กลับไปหน้า Projects
        </Link>
      </div>
    </div>
  );
}
