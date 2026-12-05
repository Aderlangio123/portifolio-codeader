import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Terminal,
  Sparkles,
  Check,
  Copy,
  X,
  Play,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  Activity,
  Award,
  CheckCircle2,
  MapPin,
  Cpu,
  Globe,
  Sliders,
  Sun,
  Moon,
  ChevronDown,
  ChevronRight,
  Star,
  Zap,
  Rocket,
  BarChart2,
  Laptop,
  Server,
  Wifi,
  PenTool,
  Key,
  Terminal as TerminalIcon,
} from "lucide-react";

const PROJECTS = [
  {
    id: "wastech",
    category: "Full Stack",
    badge: "Bronze OBT 2023",
    title: "WasTech",
    subtitle: "Plataforma de Inteligência Climática & Sustentabilidade no Campo",
    summary:
      "Sistema web completo que cruza dados climáticos da NASA POWER com monitoramento de lavouras, comunidade e gamificação. Premiado na Olimpíada Brasileira de Tecnologia.",
    problem:
      "Pequenos e médios produtores precisavam de uma forma simples de acompanhar condições climáticas e boas práticas sustentáveis sem depender de planilhas complexas.",
    solution:
      "Plataforma web integrada à NASA POWER API, com autenticação Firebase, banco em tempo real, dashboard visual de radiação solar/umidade/EcoScore, e mecânicas de gamificação (pontos, níveis, conquistas).",
    stack: ["React", "Node.js", "Firebase", "JavaScript", "NASA POWER API", "HTML/CSS"],
    repoUrl: "https://github.com/Aderlangio123/wast-tech-completa",
    liveUrl: "https://github.com/Aderlangio123/wast-tech-completa",
    imageUrl: "/wastech-dashboard.png",
    accent: "emerald",
    metrics: { users: "200+", uptime: "99.9%", performance: "92/100", award: "Bronze OBT" },
    year: "2024",
  },
  {
    id: "focusflow",
    category: "Frontend",
    badge: "React + TypeScript + Tailwind",
    title: "FocusFlow",
    subtitle: "Gestão de Tarefas com Pomodoro, Filtros & Persistência Local",
    summary:
      "Aplicação de produtividade com timer Pomodoro, gerenciamento de tarefas (CRUD), filtros instantâneos, categorias, prioridades e sincronização via LocalStorage.",
    problem:
      "Criar ferramenta de produtividade leve, sem backend, com UX fluida, estados previsíveis e zero dependências desnecessárias.",
    solution:
      "React 19 + TypeScript estrito + Tailwind CSS v4 + React Router + React Hot Toast + React Icons. Arquitetura com Context API + Custom Hooks, filtros em tempo real, persistência local.",
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "React Router", "React Hot Toast", "React Icons", "Vite"],
    repoUrl: "https://github.com/Aderlangio123/FocusFlow-Tarefas",
    liveUrl: "https://github.com/Aderlangio123/FocusFlow-Tarefas",
    imageUrl: "/focusflow1.png",
    accent: "violet",
    metrics: { bundle: "<50kb", lighthouse: "98", features: "Pomodoro + CRUD + Filtros" },
    year: "2024",
  },
  {
    id: "bibliotecagames",
    category: "Frontend",
    badge: "Catálogo de Jogos · Tailwind",
    title: "BibliotecaGames",
    subtitle: "Catálogo de Jogos Gratuitos (FreeToGame API)",
    summary:
      "Interface para descoberta de jogos free-to-play com busca, filtros por categoria/plataforma, cards responsivos e detalhes. Consumo de API pública REST.",
    problem:
      "Criar vitrine de jogos gratuita, rápida e visualmente atrativa, demonstrando consumo de API externa com estados de loading e erro.",
    solution:
      "React 19 + Tailwind CSS v4 + FreeToGame API. Busca em tempo real, filtros combinados, grid responsivo, skeleton loaders, tratamento de erros de rede.",
    stack: ["React 19", "Tailwind CSS v4", "FreeToGame API", "Vite"],
    repoUrl: "https://github.com/Aderlangio123/BibliotecaGames",
    liveUrl: "",
    imageUrl: "",
    accent: "orange",
    metrics: { api: "FreeToGame", filters: "Categoria/Plataforma", search: "Tempo real" },
    year: "2024",
  },
];

const SERVICES = [
  {
    icon: Layers,
    title: "Sistemas Web & Dashboards",
    description:
      "Painéis administrativos, controles internos, áreas de membros e plataformas completas sob medida para a rotina do seu negócio.",
    tags: ["Next.js", "React", "TypeScript", "MySQL / Firebase"],
    color: "emerald",
  },
  {
    icon: Terminal,
    title: "APIs REST & Integrações",
    description:
      "Desenvolvimento de backends seguros, webhooks e integração entre sistemas, CRMs, meios de pagamento e bancos de dados.",
    tags: ["Node.js", "Express", "REST", "Deploy em Nuvem"],
    color: "cyan",
  },
  {
    icon: Globe,
    title: "Landing Pages & Apps Modernos",
    description:
      "Páginas rápidas, responsivas e bem construídas para lançar produtos, validar ideias e converter clientes com credibilidade.",
    tags: ["Performance", "UI Responsiva", "SEO", "Vercel"],
    color: "violet",
  },
];

const TECH_STACK = [
  { name: "Node.js", category: "Backend", icon: Server, color: "emerald" },
  { name: "TypeScript", category: "Language", icon: Code2, color: "cyan" },
  { name: "React", category: "Frontend", icon: Laptop, color: "blue" },
  { name: "Express", category: "Backend", icon: Server, color: "zinc" },
  { name: "JavaScript", category: "Language", icon: Code2, color: "amber" },
  { name: "C# / .NET", category: "Language", icon: Code2, color: "purple" },
  { name: "MySQL", category: "Database", icon: Database, color: "blue" },
  { name: "Firebase", category: "Database", icon: Database, color: "amber" },
  { name: "Tailwind CSS", category: "Styling", icon: PenTool, color: "cyan" },
  { name: "REST APIs", category: "Architecture", icon: Wifi, color: "violet" },
  { name: "Render / Railway", category: "Cloud", icon: Globe, color: "blue" },
  { name: "Git & GitHub", category: "Tools", icon: TerminalIcon, color: "zinc" },
  { name: "JWT", category: "Auth", icon: Key, color: "amber" },
];

const EXPERIENCE = [
  {
    role: "Estudante & Competidor",
    company: "EEEP Prof. Sebastião Vasconcelos Sobrinho",
    period: "2024 - 2026",
    location: "Tianguá, CE",
    description: "Ensino Médio Técnico em Desenvolvimento de Sistemas (3º ano). Medalha de Bronze na Olimpíada Brasileira de Tecnologia 2023 (Projeto WasTech, nota 8,96). Menção Honrosa no Desafio dos Dados 2025 - destaque nacional entre 340+ equipes. Projetos: WasTech (Plataforma climática NASA POWER), API de Seleções, FocusFlow, Galeria de Jogos.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Node.js", "Firebase", "MySQL", "Git"],
  },
  {
    role: "Estagiário Full Stack",
    company: "Proserv Consultoria",
    period: "Ago/2026 - Nov/2026",
    location: "Tianguá, CE",
    description: "Estágio em desenvolvimento de sistemas internos, APIs REST e dashboards operacionais. Construção de painéis de controle, integrações com CRM (DataCrazy), automação de processos manuais.",
    technologies: ["Next.js", "Node.js", "TypeScript", "MySQL", "REST APIs", "Firebase"],
  },
  {
    role: "Desenvolvedor Full Stack",
    company: "Proserv Consultoria",
    period: "Dez/2026 - Presente",
    location: "Tianguá, CE",
    description: "Desenvolvedor em fase inicial para uma Fintech. Atuação com Jira e metodologias ágeis, desenvolvimento de features, manutenção de serviços e alterações de código para sistemas internos da empresa.",
    technologies: ["Node.js", "TypeScript", "REST APIs", "CI/CD", "Jira"],
  },
];

const ACCOLADES = [
  {
    title: "Medalha de Bronze · Olimpíada Brasileira de Tecnologia",
    detail: "Projeto WasTech — Nota 8,96 · Seleção Nacional",
    icon: Award,
    color: "amber",
  },
  {
    title: "Menção Honrosa · Desafio dos Dados 2025",
    detail: "Destaque nacional entre 340+ equipes",
    icon: Sparkles,
    color: "emerald",
  },
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const ACCENT_COLORS = {
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", solid: "bg-emerald-500", hover: "hover:bg-emerald-500/20" },
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400", solid: "bg-cyan-500", hover: "hover:bg-cyan-500/20" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400", solid: "bg-amber-500", hover: "hover:bg-amber-500/20" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400", solid: "bg-violet-500", hover: "hover:bg-violet-500/20" },
  blue: { bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-400", solid: "bg-blue-500", hover: "hover:bg-blue-500/20" },
  zinc: { bg: "bg-zinc-500/10", border: "border-zinc-500/20", text: "text-zinc-400", solid: "bg-zinc-500", hover: "hover:bg-zinc-500/20" },
  orange: { bg: "bg-orange-500/10", border: "border-orange-500/20", text: "text-orange-400", solid: "bg-orange-500", hover: "hover:bg-orange-500/20" },
  purple: { bg: "bg-purple-500/10", border: "border-purple-500/20", text: "text-purple-400", solid: "bg-purple-500", hover: "hover:bg-purple-500/20" },
};

function AccentBadge({ accent, children, className = "" }) {
  const colors = ACCENT_COLORS[accent] || ACCENT_COLORS.emerald;
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md font-mono text-[11px] font-medium ${colors.bg} ${colors.border} ${colors.text} ${className}`}>
      {children}
    </span>
  );
}

function AccentIcon({ accent, children, size = 5, className = "" }) {
  const colors = ACCENT_COLORS[accent] || ACCENT_COLORS.emerald;
  return (
    <div className={`flex h-${size} w-${size} items-center justify-center rounded-xl ${colors.bg} ${colors.border} ${colors.text} ${className}`}>
      {children}
    </div>
  );
}

function ProjectPreview({ project, isModal = false }) {
  const height = isModal ? "h-72" : "h-48";
  if (project.imageUrl) {
    return <img src={project.imageUrl} alt={project.title} className={`${height} w-full object-cover transition-transform duration-500 group-hover:scale-105`} />;
  }

  const colors = ACCENT_COLORS[project.accent] || ACCENT_COLORS.emerald;

  switch (project.id) {
    case "wastech":
      return (
        <div className={`relative flex flex-col justify-between ${height} w-full bg-[#0D1311] p-4 text-left font-mono text-xs overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2.5">
            <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /><span className="text-emerald-300 font-medium">wastech.app / dashboard</span></div>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300 border border-emerald-500/20">NASA POWER SYNC</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-3">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-2.5"><div className="text-[10px] text-zinc-400">Radiação Solar</div><div className="mt-1 text-sm font-semibold text-white">21.4 MJ</div><div className="mt-0.5 text-[10px] text-emerald-400">+4.2% ideal</div></div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-2.5"><div className="text-[10px] text-zinc-400">Umidade Solo</div><div className="mt-1 text-sm font-semibold text-white">68%</div><div className="mt-0.5 text-[10px] text-emerald-400">Estável</div></div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-2.5"><div className="text-[10px] text-zinc-400">EcoScore</div><div className="mt-1 text-sm font-semibold text-emerald-400">940 pts</div><div className="mt-0.5 text-[10px] text-zinc-400">Nível Ouro</div></div>
          </div>
          <div className="flex items-end gap-1.5 h-12 pt-1">
            {[42, 58, 51, 74, 68, 89, 82, 95, 88, 96].map((h, i) => <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-emerald-600/30 to-emerald-400/80 transition-all duration-300 group-hover:to-emerald-300" />)}
          </div>
        </div>
      );
    case "proserv-crm":
      return (
        <div className={`relative flex flex-col justify-between ${height} w-full bg-[#0E1015] p-4 text-left font-mono text-xs overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="ml-2 text-zinc-400">painel-operacional.internal</span></div>
            <span className="text-[10px] text-cyan-400">API Conectada</span>
          </div>
          <div className="my-2.5 space-y-2">
            {[{ name: "Sincronização DataCrazy CRM", status: "Ativo", code: "200 OK" }, { name: "Controle de Turnos & Equipe", status: "Online", code: "18 ativos" }, { name: "Validação de Registros", status: "Concluído", code: "0 falhas" }].map((row) => (
              <div key={row.name} className="flex items-center justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/70 px-3 py-2">
                <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-[11px] text-zinc-200">{row.name}</span></div>
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-cyan-300">{row.code}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500"><span>Next.js · Node.js · TypeScript</span><span>Latência média: 38ms</span></div>
        </div>
      );
    case "api-selecoes":
      return (
        <div className={`relative flex flex-col justify-between ${height} w-full bg-[#0C0C0E] p-4 text-left font-mono text-xs overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-1.5">
              {["GET /selecoes", "GET /selecoes/1", "POST /selecoes", "PUT /selecoes/1", "DELETE /selecoes/1"].map((ep) => (
                <span key={ep} className="rounded px-2 py-1 text-[10px] bg-zinc-900 text-zinc-400 border border-zinc-800">{ep}</span>
              ))}
            </div>
            <span className="text-[10px] text-emerald-400">200 OK · 42ms</span>
          </div>
          <pre className="my-2 overflow-x-auto rounded-lg border border-zinc-800/80 bg-zinc-950 p-2.5 text-[10.5px] leading-relaxed text-zinc-300">{`[
  { "id": 1, "selecao": "Brasil", "grupo": "G", "titulos": 5 },
  { "id": 2, "selecao": "Argentina", "grupo": "C", "titulos": 3 },
  { "id": 3, "selecao": "França", "grupo": "D", "titulos": 2 }
]`}</pre>
          <div className="flex items-center justify-between text-[10px] text-zinc-500"><span>Render + Railway MySQL</span><span>CI/CD Ativo</span></div>
        </div>
      );
    case "agroapi-elorural":
      return (
        <div className={`relative flex flex-col justify-between ${height} w-full bg-[#0D110F] p-4 text-left font-mono text-xs overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5"><span className="text-zinc-300">embrapa / calculo-etc</span><span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">ClimAPI + AgroAPI</span></div>
          <div className="my-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-3"><span className="text-[10px] text-zinc-400">ETo Referência</span><div className="mt-1 text-base font-bold text-white">4.82 mm/dia</div><span className="text-[10px] text-zinc-500">Penman-Monteith</span></div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3"><span className="text-[10px] text-emerald-300">Lâmina ETc Final</span><div className="mt-1 text-base font-bold text-emerald-400">5.54 mm/dia</div><span className="text-[10px] text-emerald-300/70">Kc 1.15 · Fase Média</span></div>
          </div>
          <div className="flex items-center justify-between rounded-md bg-zinc-900/90 px-3 py-1.5 text-[10px] text-zinc-400 border border-zinc-800"><span>Rota Logística EloRural</span><span className="text-zinc-200">Tianguá → Fortaleza · Ativa</span></div>
        </div>
      );
    default:
      return (
        <div className={`relative flex flex-col justify-between ${height} w-full bg-[#100E14] p-4 text-left font-mono text-xs overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5"><span className="text-zinc-300">focusflow.tsx</span><span className="text-[10px] text-violet-400">TypeScript · Strict</span></div>
          <div className="my-2.5 space-y-2">
            {[{ label: "Arquitetura com Context API + Hooks", done: true }, { label: "Filtros instantâneos e busca em tempo real", done: true }, { label: "Integração FreeToGame REST API", done: false }].map((task) => (
              <div key={task.label} className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
                <span className={`flex h-4 w-4 items-center justify-center rounded border ${task.done ? "border-emerald-500 bg-emerald-500/20 text-emerald-400" : "border-zinc-600"}`}>{task.done && <Check className="h-2.5 w-2.5" />}</span>
                <span className={`text-[11px] ${task.done ? "line-through text-zinc-500" : "text-zinc-200"}`}>{task.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500"><span>LocalStorage Sync</span><span>Zero bloat</span></div>
        </div>
      );
  }
}

function SkillTag({ tech }) {
  const colors = ACCENT_COLORS[tech.color] || ACCENT_COLORS.emerald;
  const Icon = tech.icon;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs text-zinc-200 transition-all duration-200 hover:scale-105 ${colors.border} ${colors.bg}`}
    >
      <Icon className={`h-3.5 w-3.5 ${colors.text}`} />
      <span>{tech.name}</span>
      <span className={`ml-1 px-1.5 py-0.5 rounded text-[10px] font-medium capitalize ${colors.text}`}>{tech.category.toLowerCase()}</span>
    </motion.div>
  );
}

function NavLink({ href, children, className = "" }) {
  return (
    <a href={href} className={`relative py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-500 after:transition-all hover:after:w-full ${className}`}>
      {children}
    </a>
  );
}

function Button({ children, variant = "primary", className = "", href, ...props }) {
  const variants = {
    primary: "inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors",
    secondary: "inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-5 py-3 text-sm font-semibold text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900 transition-colors",
    ghost: "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors",
    "primary-lg": "inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-base font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors",
    "secondary-lg": "inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-6 py-4 text-base font-semibold text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900 transition-colors",
  };
  const Comp = href ? "a" : "button";
  return <Comp className={`${variants[variant]} ${className}`} href={href} {...props}>{children}</Comp>;
}

function SectionTitle({ label, title, description }) {
  return (
    <motion.div variants={itemVariants} className="max-w-3xl">
      <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">{label}</span>
      <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">{title}</h2>
      {description && <p className="mt-4 text-lg text-zinc-400 leading-relaxed">{description}</p>}
    </motion.div>
  );
}

function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
      aria-label={theme === "dark" ? "Alternar para modo claro" : "Alternar para modo escuro"}
    >
      <AnimatePresence mode="wait">
        {theme === "dark" ? (
          <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
            <Sun className="h-5 w-5 text-amber-400" />
          </motion.div>
        ) : (
          <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
            <Moon className="h-5 w-5 text-blue-400" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

function FloatingOrbs() {
  const codeSnippets = [
    "const api = await fetch('/api/users')",
    "const [state, setState] = useState(initial)",
    "db.query('SELECT * FROM users')",
    "app.get('/health', (req, res) => res.ok())",
    "interface User { id: string; name: string }",
    "npm run build && npm run deploy",
    "git commit -m 'feat: add auth'",
    "docker build -t myapp .",
    "SELECT * FROM transactions WHERE status='pending'",
    "try { await db.connect() } catch (e) { log(e) }",
    "export default function App() { return <Main /> }",
    "const hash = await bcrypt.hash(password, 10)",
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl animate-pulse" style={{ animationDuration: "10s", animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-violet-500/5 blur-3xl animate-pulse" style={{ animationDuration: "12s", animationDelay: "4s" }} />

      <CodeRain snippets={codeSnippets} />
      <FloatingCodeLines />
    </div>
  );
}

function CodeRain({ snippets }) {
  const [height, setHeight] = useState(typeof window !== "undefined" ? window.innerHeight : 1000);
  useEffect(() => {
    const handleResize = () => setHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {snippets.map((snippet, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: [0, 0.15, 0], y: [0, height + 100] }}
          transition={{
            duration: 15 + Math.random() * 10,
            delay: Math.random() * 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="fixed left-[calc(5%+{i*7}%)] top-0 font-mono text-[11px] text-emerald-500/20 whitespace-nowrap select-none"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            animationDelay: `${Math.random() * 20}s`,
          }}
        >
          {snippet}
        </motion.div>
      ))}
    </>
  );
}

function FloatingCodeLines() {
  const lines = [
    "import { useState, useEffect } from 'react';",
    "const api = await fetch('/api/data');",
    "return <div className='container'>Hello</div>;",
    "SELECT * FROM users WHERE active = true;",
    "npm run dev -- --host",
    "git push origin main",
    "docker-compose up -d",
    "interface Config { port: number; }",
    "app.listen(3000, () => console.log('🚀'));",
    "try { await connect() } catch (e) { log(e) }",
  ];

  return (
    <>
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 0.08, 0],
            x: i % 2 === 0 ? [-50, 50] : [50, -50],
            y: [0, -200],
          }}
          transition={{
            duration: 20 + Math.random() * 15,
            delay: Math.random() * 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="fixed font-mono text-[10px] text-cyan-500/10 whitespace-nowrap select-none pointer-events-none"
          style={{
            left: `${5 + (i * 8) % 85}%`,
            top: `${10 + (i * 10) % 80}%`,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {line}
        </motion.div>
      ))}
    </>
  );
}

function TypingText({ text, speed = 50, className = "", loop = true, pauseMs = 2000 }) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!deleting) {
      if (index < text.length) {
        const timeout = setTimeout(() => {
          setDisplayed(text.slice(0, index + 1));
          setIndex(index + 1);
        }, speed);
        return () => clearTimeout(timeout);
      } else if (loop) {
        // Pause before deleting
        const pauseTimeout = setTimeout(() => {
          setDeleting(true);
        }, pauseMs);
        return () => clearTimeout(pauseTimeout);
      }
    } else {
      if (index > 0) {
        const timeout = setTimeout(() => {
          setDisplayed(text.slice(0, index - 1));
          setIndex(index - 1);
        }, speed / 2);
        return () => clearTimeout(timeout);
      } else {
        setDeleting(false);
      }
    }
  }, [index, text, speed, loop, pauseMs, deleting]);

  return (
    <span className={className}>
      {displayed}<span className="relative ml-1 inline-block w-1 h-5 bg-emerald-400 animate-pulse" />
    </span>
  );
}

function TerminalCursor({ className = "" }) {
  return <span className={`inline-block w-1.5 h-5 bg-emerald-400 animate-pulse ${className}`} />;
}

function LoopingTechStack() {
  const items = [
    { label: "Node.js", color: "text-emerald-400" },
    { label: "TypeScript", color: "text-cyan-400" },
    { label: "React", color: "text-blue-400" },
    { label: "Next.js", color: "text-zinc-400" },
    { label: "MySQL", color: "text-amber-400" },
    { label: "C#", color: "text-purple-400" },
    { label: "JWT", color: "text-violet-400" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentItem = items[currentIndex];
    const fullText = `● ${currentItem.label}`;

    if (!deleting) {
      if (charIndex < fullText.length) {
        const timeout = setTimeout(() => {
          setDisplayed(fullText.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        // Pause before deleting
        const pauseTimeout = setTimeout(() => {
          setDeleting(true);
        }, 800);
        return () => clearTimeout(pauseTimeout);
      }
    } else {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setDisplayed(fullText.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, 20);
        return () => clearTimeout(timeout);
      } else {
        setDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }
    }
  }, [charIndex, currentIndex, deleting, items]);

  return (
    <span className={items[currentIndex].color}>
      {displayed}
      <span className="relative ml-1 inline-block w-1 h-4 bg-emerald-400 animate-pulse" />
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const navLinks = [
    { href: "#projetos", label: "Projetos" },
    { href: "#servicos", label: "Serviços" },
    { href: "#sobre", label: "Sobre" },
    { href: "#experiencia", label: "Experiência" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80" : "bg-transparent"}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20" aria-label="Navegação principal">
        <a href="#" className="flex items-center gap-3 group" aria-label="CodeAder - Início">
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 font-mono text-sm font-bold text-emerald-400 group-hover:border-emerald-500/50 transition-colors"
          >
            FA
          </motion.div>
          <span className="hidden sm:block font-bold text-white">CodeAder</span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle theme={theme} setTheme={setTheme} />

          <div className="hidden lg:flex items-center gap-3">
            <a href="#contato" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3 py-1">Fazer orçamento</a>
            <Button variant="primary" href="#contato" className="text-xs">
              <ArrowUpRight className="h-4 w-4" /> Orçamento
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-zinc-800/80 bg-[#09090B]/95 backdrop-blur-md px-4 py-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href} className="py-3 text-lg border-b border-zinc-800/50" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </NavLink>
              ))}
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/50">
                <a href="#contato" className="flex-1 text-center py-3 text-lg font-medium text-zinc-400 hover:text-white transition-colors">Fazer orçamento</a>
                <Button variant="primary" href="#contato" className="flex-1 justify-center">
                  <ArrowUpRight className="h-4 w-4" /> Orçamento
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 lg:pt-20 overflow-hidden">
      <>
        <FloatingOrbs />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              variants={itemVariants}
              className="lg:col-span-7"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <TypingText text="Disponível para projetos freelance &amp; parcerias" speed={40} className="font-mono text-xs" />
                <TerminalCursor />
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              >
                Construo sistemas web, APIs e produtos digitais que{" "}
                <span className="relative text-emerald-400">
                  funcionam de verdade.
                  <span className="absolute bottom-0 left-0 right-0 h-1.5 bg-emerald-500/30 -z-10" />
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-2xl text-lg sm:text-xl text-zinc-400 leading-relaxed"
              >
                Sou <strong className="text-zinc-200 font-semibold">Francisco Aderlangio (Ader)</strong>, desenvolvedor Backend &amp; Full Stack. Transformo ideias e gargalos operacionais em aplicações rápidas, escaláveis e bem testadas com
                <span className="ml-1 flex items-center gap-2 font-mono text-base text-zinc-200">
                  <span className="text-emerald-400">$</span>
                  <span className="text-zinc-500">stack</span>
                  <span className="text-emerald-400">--list</span>
                </span>
                <div className="mt-2 ml-6 flex flex-wrap gap-1.5 font-mono text-sm text-zinc-300">
                  <LoopingTechStack />
                </div>
                <TerminalCursor className="ml-2" />
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Button variant="primary-lg" href="#projetos">
                  <span>Ver projetos em destaque</span>
                  <ArrowUpRight className="h-5 w-5" />
                </Button>
                <Button variant="secondary-lg" href="#contato">
                  <Mail className="h-5 w-5 text-emerald-400" />
                  <span>Solicitar proposta</span>
                </Button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-16 flex flex-wrap items-center gap-8 text-sm"
              >
                <div className="flex items-center gap-2 text-zinc-400">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  <span>Tianguá, CE — Brasil</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span>Disponível para freelance</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Github className="h-4 w-4" />
                  <a href="https://github.com/Aderlangio123" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">68 repositórios</a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="lg:col-span-5 relative"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 via-transparent to-cyan-500/10 rounded-3xl blur-2xl" />
                <div className="relative rounded-3xl border border-zinc-800/50 bg-gradient-to-br from-zinc-950/50 to-zinc-900/50 p-1 shadow-2xl">
                  <div className="rounded-2xl border border-zinc-800/50 bg-[#09090B] p-6 aspect-square flex items-center justify-center">
                    <img
                      src="/avatar-francisco-cartoon.png"
                      alt="Ilustração em estilo cartoon de Francisco Aderlangio"
                      className="max-w-full max-h-[400px] object-contain drop-shadow-[0_20px_40px_rgba(16,185,129,0.15)]"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mt-6 relative z-10"
              >
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 shadow-xl backdrop-blur-sm min-w-[200px] mx-auto max-w-xs">
                  <div className="flex items-center gap-2 text-zinc-400 mb-3 justify-center">
                    <Activity className="h-4 w-4 text-emerald-400" />
                    <span className="font-mono text-xs uppercase tracking-wider">Status &amp; Destaques</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3 text-center">
                      <div className="font-mono text-xs text-zinc-400">Repositórios</div>
                      <div className="mt-1 text-2xl font-extrabold text-white">68</div>
                      <div className="mt-0.5 text-xs text-zinc-500">Código aberto no GitHub</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3 text-center">
                      <div className="font-mono text-xs text-zinc-400">Foco Atual</div>
                      <div className="mt-1 text-lg font-bold text-emerald-400">Full Stack</div>
                      <div className="mt-0.5 text-xs text-zinc-500">Sistemas &amp; APIs REST</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {ACCOLADES.map((award, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-3"
                      >
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${ACCENT_COLORS[award.color].bg} ${ACCENT_COLORS[award.color].border}`}>
                          <award.icon className={`h-4 w-4 ${ACCENT_COLORS[award.color].text}`} />
                        </div>
                        <div className="text-xs">
                          <div className="font-semibold text-white">{award.title}</div>
                          <div className="text-[11px] text-zinc-400">{award.detail}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="h-6 w-6 text-zinc-600" />
        </motion.div>
      </>
    </section>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["Todos", "Full Stack", "Frontend"];
  const filteredProjects = activeFilter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projetos" className="py-20 lg:py-28 border-t border-zinc-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="mb-12">
          <SectionTitle
            label="// Portfólio Selecionado"
            title="Projetos &amp; Sistemas Construídos"
            description="Uma seleção de projetos reais entregues para clientes e desafios técnicos. Cada caso inclui problema, solução, stack e métricas."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filtros de categoria"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${activeFilter === cat ? "bg-emerald-500 text-zinc-950 font-semibold shadow-lg shadow-emerald-500/20" : "border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-700"}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              custom={index}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-950/50 p-5 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-950 hover:shadow-xl hover:shadow-emerald-500/5 cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-800/50 mb-5">
                <ProjectPreview project={project} />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 flex justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <span className="mx-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950">Ver case study</span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-2 mb-3">
                <AccentBadge accent={project.accent}>{project.badge}</AccentBadge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
                  <span>Detalhes</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{project.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-2">{project.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 border border-zinc-800">{tech}</span>
                ))}
                {project.stack.length > 4 && <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-500 border border-zinc-800">+{project.stack.length - 4}</span>}
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-800/50 flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors">
                  <Github className="h-3.5 w-3.5" />
                  <span>Código</span>
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  const colors = ACCENT_COLORS[project.accent] || ACCENT_COLORS.emerald;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 lg:p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute right-4 top-4 rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors" aria-label="Fechar modal"><X className="h-5 w-5" /></button>

        <AccentBadge accent={project.accent} className="mb-3">{project.badge}</AccentBadge>
        <h3 id="modal-title" className="text-2xl lg:text-3xl font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-zinc-400">{project.subtitle}</p>

        <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-zinc-800">
          <ProjectPreview project={project} isModal />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-5">
            <div className="font-mono text-xs uppercase text-zinc-400">O Problema</div>
            <p className="mt-3 text-zinc-300 leading-relaxed">{project.problem}</p>
          </div>
          <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-5">
            <div className="font-mono text-xs uppercase text-emerald-400">A Solução Técnica</div>
            <p className="mt-3 text-zinc-300 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {Object.entries(project.metrics).map(([key, value]) => (
            <div key={key} className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-4 text-center">
              <div className="text-2xl font-extrabold text-white">{value}</div>
              <div className="mt-1 font-mono text-xs text-zinc-400 capitalize">{key.replace(/_/g, " ")}</div>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <div className="font-mono text-xs text-zinc-400 mb-2">Stack utilizada</div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className={`rounded-lg border px-3 py-1 font-mono text-xs text-zinc-200 ${colors.border} ${colors.bg}`}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-800">
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"><Github className="h-4 w-4" /><span>Ver repositório no GitHub</span></a>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-200 hover:border-zinc-700 transition-colors"><ExternalLink className="h-4 w-4" /><span>Acessar projeto</span></a> }
        </div>
      </motion.div>
    </motion.div>
  );
}

function Services() {
  return (
    <section id="servicos" className="py-20 lg:py-28 border-t border-zinc-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="max-w-2xl mb-16">
          <SectionTitle
            label="// Serviços Freelance"
            title="Como posso ajudar no seu projeto"
            description="Desenvolvimento direto, sem enrolação e com entregas acompanhadas etapa por etapa. Do conceito ao deploy."
          />
        </motion.div>

        <motion.div variants={containerVariants} className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const colors = ACCENT_COLORS[service.color];
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                custom={index}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-950/50 p-6 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-950 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <AccentIcon accent={service.color} size={11} className="mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </AccentIcon>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors relative z-10">{service.title}</h3>
                <p className="mt-3 text-zinc-400 leading-relaxed relative z-10">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 relative z-10">
                  {service.tags.map((tag) => (
                    <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-[11px] text-zinc-300 border transition-colors ${colors.border} ${colors.bg} hover:text-white`}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="py-20 lg:py-28 border-t border-zinc-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="max-w-2xl mb-16">
          <SectionTitle
            label="// Trajetória"
            title="Experiência &amp; Formação"
            description="Minha jornada do ensino técnico em Tianguá, passando por olimpíadas nacionais, até desenvolvedor Full Stack em Fintech na Proserv Consultoria."
          />
        </motion.div>

        <motion.div variants={containerVariants} className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500/50 via-transparent to-zinc-800" />
          {EXPERIENCE.map((exp, index) => (
            <motion.div key={exp.role} variants={itemVariants} custom={index} className="relative pl-16 pb-12 last:pb-0">
              <div className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-zinc-900 z-10" style={{ borderColor: index === 0 ? "rgb(16 185 129)" : "rgb(16 185 129 / 0.3)" }}>
                {index === 0 ? <Activity className="h-5 w-5 text-emerald-400" /> : <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
              </div>
              <div className="rounded-2xl border border-zinc-800/50 bg-zinc-950/50 p-6 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-950">
                <div className="flex flex-wrap items-baseline gap-3 mb-2">
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <span className="text-zinc-500">·</span>
                  <span className="font-medium text-zinc-300">{exp.company}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400 mb-3">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{exp.location}</span>
                  <span className="flex items-center gap-1"><ChevronRight className="h-3.5 w-3.5" />{exp.period}</span>
                </div>
                <p className="text-zinc-300 leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 border border-zinc-800">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="habilidades" className="py-20 lg:py-28 border-t border-zinc-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="max-w-2xl mb-12">
          <SectionTitle
            label="// Stack Tecnológica"
            title="Tecnologias que domino"
            description="Ferramentas e linguagens que uso no dia a dia para construir produtos robustos, escaláveis e performáticos."
          />
        </motion.div>

        <motion.div variants={containerVariants} className="flex flex-wrap gap-3">
          {TECH_STACK.map((tech, index) => (
            <motion.div key={tech.name} variants={itemVariants} custom={index}>
              <SkillTag tech={tech} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [scopeType, setScopeType] = useState("Sistema Web / Dashboard");
  const [clientName, setClientName] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [email, setEmail] = useState("");
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [formStatus, setFormStatus] = useState("idle");

  const scopeOptions = ["Sistema Web / Dashboard", "API REST / Integração", "Landing Page", "Outro projeto"];

  const generatedMessage = `Olá Francisco! Tudo bem?${clientName ? ` Meu nome é ${clientName}.` : ""} Tenho interesse em conversar sobre um projeto de ${scopeType}.${projectBrief ? ` Resumo da ideia: ${projectBrief}` : ""}${email ? ` Meu e-mail para contato: ${email}` : ""}`;

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(generatedMessage);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");
    const mailtoLink = `mailto:faderlangio123@gmail.com?subject=${encodeURIComponent(`Orçamento: ${scopeType}`)}&body=${encodeURIComponent(generatedMessage)}`;
    window.location.href = mailtoLink;
    setTimeout(() => setFormStatus("success"), 1000);
    setTimeout(() => setFormStatus("idle"), 3000);
  };

  return (
    <section id="contato" className="py-20 lg:py-28 border-t border-zinc-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <SectionTitle
              label="// Vamos conversar"
              title="Tem uma ideia ou sistema para tirar do papel?"
              description="Preencha o formulário ao lado ou use os contatos diretos. Respondo em até 24h com uma visão técnica e proposta de escopo."
            />

            <div className="mt-10 space-y-4">
              <a href="mailto:faderlangio123@gmail.com" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-zinc-200 hover:border-emerald-500/50 hover:bg-zinc-950 transition-all duration-200 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="font-mono text-xs text-zinc-400">E-mail direto</p>
                  <p className="font-medium group-hover:text-emerald-400 transition-colors">faderlangio123@gmail.com</p>
                </div>
              </a>

              <a href="https://github.com/Aderlangio123" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-950 transition-all duration-200">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:border-zinc-700 transition-colors"><Github className="h-5 w-5" /></div>
                <div>
                  <p className="font-mono text-xs text-zinc-400">GitHub</p>
                  <p className="font-medium">github.com/Aderlangio123</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/francisco-aderlangio-b9b127388/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-950 transition-all duration-200">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors"><Linkedin className="h-5 w-5" /></div>
                <div>
                  <p className="font-mono text-xs text-zinc-400">LinkedIn</p>
                  <p className="font-medium">francisco-aderlangio</p>
                </div>
              </a>
            </div>

            <div className="mt-10 rounded-2xl border border-zinc-800/50 bg-zinc-950/50 p-5">
              <p className="font-mono text-xs text-zinc-400 mb-3">Disponibilidade atual</p>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-emerald-400">Aberto para novos projetos</span>
              </div>
              <p className="mt-2 text-xs text-zinc-500">Início imediato · Remoto ou híbrido</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-6 lg:p-8 space-y-6">
              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-2">1. Tipo de projeto</label>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tipo de projeto">
                  {scopeOptions.map((type) => (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={scopeType === type}
                      onClick={() => setScopeType(type)}
                      className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${scopeType === type ? "bg-emerald-500 text-zinc-950 font-semibold shadow-lg shadow-emerald-500/20" : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white"}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="clientName" className="block font-mono text-xs text-zinc-400 mb-1.5">2. Seu nome ou empresa</label>
                  <input id="clientName" type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Ex: João Silva · Loja X" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors" />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-zinc-400 mb-1.5">3. Seu e-mail (opcional)</label>
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Ex: joao@email.com" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors" />
                </div>
              </div>

              <div>
                <label htmlFor="projectBrief" className="block font-mono text-xs text-zinc-400 mb-1.5">4. Objetivo principal do projeto</label>
                <textarea id="projectBrief" value={projectBrief} onChange={(e) => setProjectBrief(e.target.value)} placeholder="Descreva brevemente o que você precisa...&#10;Ex: Painel para controlar pedidos de e-commerce com integração ao ERP" rows={4} className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors resize-none" />
              </div>

              <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-zinc-400">Mensagem gerada automaticamente:</span>
                  <button type="button" onClick={handleCopyBrief} className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                    {copiedBrief ? <><Check className="h-3.5 w-3.5" /><span>Copiado!</span></> : <><Copy className="h-3.5 w-3.5" /><span>Copiar texto</span></>}
                  </button>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-mono bg-zinc-900/50 rounded p-3 max-h-32 overflow-y-auto whitespace-pre-wrap">{generatedMessage}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" variant="primary-lg" disabled={formStatus === "submitting"} className="flex-1 sm:flex-none">
                  {formStatus === "submitting" ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                      Enviando...
                    </>
                  ) : formStatus === "success" ? (
                    <>
                      <Check className="h-5 w-5" />
                      E-mail aberto!
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Enviar por E-mail
                    </>
                  )}
                </Button>
                <Button variant="secondary-lg" href="https://www.linkedin.com/in/francisco-aderlangio-b9b127388/" target="_blank" rel="noreferrer">
                  <Linkedin className="h-5 w-5" />
                  Chamar no LinkedIn
                </Button>
              </div>

              <p className="text-xs text-zinc-500 text-center">Ao enviar, seu cliente de e-mail padrão será aberto com a mensagem pré-preenchida. Seus dados não são armazenados.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-800/80 py-8 text-center font-mono text-xs text-zinc-500">
      © {currentYear} Francisco Aderlangio · Desenvolvido com React &amp; Tailwind CSS
    </footer>
  );
}

export default function App() {
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMove = (e) => {
      setCursor({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950 antialiased relative">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Ultra subtle grid */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(16,185,129,0.015)_0px,rgba(16,185,129,0.015)_1px,transparent_1px,transparent_40px)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(16,185,129,0.01)_0px,rgba(16,185,129,0.01)_1px,transparent_1px,transparent_40px)]" />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(9,9,11,0.35)_100%)]" />

        {/* 3 subtle floating orbs - cursor reactive position */}
        <div
          className="absolute rounded-full blur-3xl transition-all duration-700 ease-out"
          style={{
            top: `${Math.max(5, Math.min(85, cursor.y * 100 - 15))}%`,
            left: `${Math.max(5, Math.min(85, cursor.x * 100 - 15))}%`,
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            top: `${Math.max(5, Math.min(85, (1 - cursor.y) * 100 - 10))}%`,
            left: `${Math.max(5, Math.min(85, (1 - cursor.x) * 100 - 10))}%`,
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl transition-all duration-1200 ease-out"
          style={{
            top: `${Math.max(10, Math.min(90, cursor.y * 100 + 20))}%`,
            left: `${Math.max(10, Math.min(90, cursor.x * 100 - 30))}%`,
            width: "150px",
            height: "150px",
            background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)",
          }}
        />

        {/* Rotating code cylinder */}
        <CodeCylinder />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        html { scroll-behavior: smooth; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        code, pre, .font-mono { font-family: 'JetBrains Mono', monospace; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
        .light { filter: invert(1) hue-rotate(180deg); }
        .light img, .light video, .light iframe { filter: invert(1) hue-rotate(180deg); }
        ::selection { background-color: #10b981; color: #09090b; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }

        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        .scanline::before {
          content: '';
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(16,185,129,0.25), transparent);
          animation: scanline 12s linear infinite;
          pointer-events: none;
          z-index: 9999;
        }

        @keyframes cylinderRotate {
          0% { transform: rotateY(0deg) rotateX(-15deg); }
          100% { transform: rotateY(360deg) rotateX(-15deg); }
        }
        @keyframes codeFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.15; }
          50% { transform: translateY(-20px) rotate(2deg); opacity: 0.3; }
        }
      `}</style>

      <div className="scanline" aria-hidden="true" />

      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function CodeCylinder() {
  const snippets = [
    "const api = await fetch('/api/users')",
    "const [state, setState] = useState(initial)",
    "db.query('SELECT * FROM users')",
    "app.get('/health', (req, res) => res.ok())",
    "interface User { id: string; name: string }",
    "npm run build && npm run deploy",
    "git commit -m 'feat: add auth'",
    "docker build -t myapp .",
    "SELECT * FROM transactions WHERE status='pending'",
    "try { await db.connect() } catch (e) { log(e) }",
    "export default function App() { return <Main /> }",
    "const hash = await bcrypt.hash(password, 10)",
  ];

  return (
    <div
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[-1]"
      style={{ width: "400px", height: "400px", perspective: "800px" }}
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={{ animation: "cylinderRotate 60s linear infinite", transformStyle: "preserve-3d" }}>
        {snippets.map((snippet, i) => {
          const angle = (i / snippets.length) * 360;
          const radius = 180;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.08, 0.25, 0.08] }}
              transition={{ duration: 8, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 font-mono text-[11px] text-emerald-500/30 whitespace-nowrap select-none"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px) rotateX(-15deg)`,
                transformStyle: "preserve-3d",
                fontFamily: "'JetBrains Mono', monospace",
                left: "50%",
                top: "50%",
                marginLeft: "-100px",
              }}
            >
              {snippet}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}