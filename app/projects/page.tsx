import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web App",
    description: "Full-stack online store with payment integration and real-time inventory tracking.",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    status: "Live",
  },
  {
    id: 2,
    title: "AI Chat Assistant",
    category: "AI / ML",
    description: "Conversational AI powered by large language models with context-aware responses.",
    tech: ["Python", "FastAPI", "Claude API"],
    status: "Live",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    category: "Dashboard",
    description: "Real-time data visualization with interactive charts and exportable reports.",
    tech: ["React", "D3.js", "Node.js"],
    status: "Beta",
  },
  {
    id: 4,
    title: "Mobile Banking App",
    category: "Mobile",
    description: "Secure banking application with biometric auth and instant transfers.",
    tech: ["React Native", "Expo", "Go"],
    status: "Development",
  },
  {
    id: 5,
    title: "DevOps Pipeline",
    category: "Infrastructure",
    description: "Automated CI/CD pipeline with containerization and cloud deployment.",
    tech: ["Docker", "Kubernetes", "GitHub Actions"],
    status: "Live",
  },
  {
    id: 6,
    title: "Design System",
    category: "UI/UX",
    description: "Component library with Storybook documentation and accessibility standards.",
    tech: ["Figma", "React", "Tailwind CSS"],
    status: "Beta",
  },
];

const statusColor: Record<string, string> = {
  Live: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Beta: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Development: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            ← Home
          </Link>
          <span className="text-zinc-300 dark:text-zinc-600">/</span>
          <span className="text-sm font-medium text-zinc-950 dark:text-white">Projects</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-zinc-950 dark:text-white mb-3">Projects</h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            {projects.length} projects — คลิกเพื่อดูรายละเอียด
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}?title=${encodeURIComponent(project.title)}&category=${encodeURIComponent(project.category)}`}
              className="group p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-600 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  {project.category}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {project.title}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
