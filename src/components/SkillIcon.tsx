import type { ComponentType } from "react";
import {
  SiAnthropic,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { DiAws, DiJava } from "react-icons/di";
import {
  Braces,
  Code2,
  Database,
  GraduationCap,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Plug,
  Search,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

// Icons here are always decorative — they sit beside a text label. Unlike
// lucide-react, react-icons does not hide SVGs from assistive tech by
// default, so `aria-hidden` is passed explicitly.
type Icon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
  focusable?: boolean | "true" | "false";
}>;

const map: Record<string, Icon> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  Java: DiJava,
  "C++": SiCplusplus,
  "HTML/CSS": SiHtml5,
  "HTML": SiHtml5,
  "CSS": SiCss,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  FastAPI: SiFastapi,
  "REST APIs": Braces,
  "RESTful API Design": Braces,
  "JWT Auth": KeyRound,
  MongoDB: SiMongodb,
  "Atlas Vector Search": Search,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  "Prisma ORM": SiPrisma,
  "Prisma": SiPrisma,
  Docker: SiDocker,
  AWS: DiAws,
  Vercel: SiVercel,
  Git: SiGit,
  GitHub: SiGithub,
  "CI/CD": Workflow,
  LangChain: SiLangchain,
  "OpenAI API": Sparkles,
  "RAG Pipelines": Network,
  RAG: Network,
  MCP: Plug,
  "Model Context Protocol": Plug,
  "Vector Embeddings": Layers,
  "MCP Chat & Sampling": Plug,
  MERN: Database,
  Vite: SiVite,
  "React 19": SiReact,
  React19: SiReact,
  CSS3: SiCss,
  "Context API": Braces,
  localStorage: HardDrive,
  Tailwind: SiTailwindcss,
  Express: SiExpress,
};

const fallback: Icon = Terminal;

const issuerMap: Record<string, Icon> = {
  anthropic: SiAnthropic,
  skillshikshya: GraduationCap,
  codeit: Code2,
};

function resolveKey(skill: string): string | null {
  if (map[skill]) return skill;
  // Project tags carry versions and flavour ("React 19", "CSS3",
  // "Prisma ORM") — fall back to the base technology's icon.
  const base = skill.replace(/\s*\d+(\.\d+)*$/, "").trim();
  if (map[base]) return base;
  return (
    Object.keys(map).find(
      (key) =>
        skill.toLowerCase().startsWith(key.toLowerCase()) ||
        key.toLowerCase().startsWith(skill.toLowerCase()),
    ) ?? null
  );
}

export function SkillIcon({
  skill,
  className,
}: {
  skill: string;
  className?: string;
}) {
  const key = resolveKey(skill);
  const Icon = (key ? map[key] : undefined) ?? fallback;
  return <Icon className={className} aria-hidden={true} focusable="false" />;
}

export function IssuerIcon({
  issuer,
  className,
}: {
  issuer: string;
  className?: string;
}) {
  const Icon = issuerMap[issuer] ?? GraduationCap;
  return <Icon className={className} aria-hidden={true} focusable="false" />;
}