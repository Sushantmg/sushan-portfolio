import { MotionConfig } from "framer-motion";
import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { EducationCertifications } from "@/components/EducationCertifications";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journal } from "@/components/Journal";
import { Karesansui } from "@/components/Karesansui";
import {
  Chatbot,
  CommandPalette,
  CustomCursor,
  Preloader,
} from "@/components/LazyWidgets";
import { MobileDock } from "@/components/MobileDock";
import { Navbar } from "@/components/Navbar";
import { Petals, SakuraBranch } from "@/components/Petals";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { SmoothScroll } from "@/components/SmoothScroll";
import {
  certifications,
  education,
  notes,
  noteSlug,
  profile,
  projectSlug,
  projects,
  roles,
  skillGroups,
} from "@/lib/data";
import { OG_IMAGE, RSS_ALTERNATE, siteUrl } from "@/lib/site";

const LANGUAGES = new Set(["TypeScript", "Python", "JavaScript"]);

export const metadata = {
  alternates: { canonical: "/", ...RSS_ALTERNATE },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Sushan Tamang — Full-Stack & AI Developer | RAG, MCP & Next.js",
    description:
      "Full-stack & AI developer in Pokhara, Nepal building production-grade AI apps, RAG pipelines, MCP agents, and scalable Next.js platforms.",
    url: "/",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sushan Tamang — Full-Stack & AI Developer | RAG, MCP & Next.js",
    description:
      "Full-stack & AI developer in Pokhara, Nepal building production-grade AI apps, RAG pipelines, MCP agents, and scalable Next.js platforms.",
    images: [OG_IMAGE],
  },
};

export default function Home() {
  const person = {
    "@type": "Person",
    name: profile.name,
    url: siteUrl("/"),
    jobTitle: profile.role,
    description: profile.summary,
    image: siteUrl("/images/drone.jpg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pokhara",
      addressCountry: "NP",
    },
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: Array.from(
      new Set([...roles, ...skillGroups.flatMap((group) => group.skills)]),
    ),
    worksFor: {
      "@type": "Organization",
      name: "ARLY — AI Product Finder",
    },
    alumniOf: education.map((entry) => ({
      "@type": "EducationalOrganization",
      name: entry.school,
    })),
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      ...(cert.verify ? { url: cert.verify } : {}),
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        name: profile.name,
        description:
          "Portfolio of Sushan Tamang — full-stack & AI developer building production-grade AI applications, scalable web platforms, and multi-service architectures.",
        url: siteUrl("/"),
        inLanguage: "en",
        author: person,
      },
      {
        "@type": "ProfilePage",
        name: `${profile.name} — ${profile.role}`,
        url: siteUrl("/"),
        description: profile.summary,
        mainEntity: person,
        isPartOf: { "@type": "WebSite", url: siteUrl("/") },
        inLanguage: "en",
      },
      ...projects.map((project) => {
        const programmingLanguage = project.tags.filter((tag) =>
          LANGUAGES.has(tag),
        );
        return {
          "@type": "SoftwareApplication",
          name: project.name,
          headline: project.tagline,
          description: project.description,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: siteUrl(`/case/${projectSlug(project.name)}`),
          keywords: project.tags.join(", "),
          author: person,
          dateCreated: `${project.year}-01-01`,
          ...(programmingLanguage.length > 0 ? { programmingLanguage } : {}),
          ...(project.repoUrl || project.liveUrl
            ? {
                sameAs: [project.repoUrl, project.liveUrl].filter(
                  (value): value is string => Boolean(value),
                ),
              }
            : {}),
        };
      }),
      ...notes.map((note) => ({
        "@type": "BlogPosting",
        headline: note.title,
        description: note.excerpt,
        url: siteUrl(`/journal/${noteSlug(note.title)}`),
        datePublished: note.date,
        keywords: note.tags.join(", "),
        author: person,
      })),
    ],
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="grain relative min-h-screen">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[101] -translate-y-24 border border-acid bg-carbon px-4 py-2 font-mono text-xs font-bold text-acid transition-transform duration-200 focus:translate-y-0"
      >
        skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SmoothScroll />
      {/* Ambient aurora: soft acid/vermilion glows that give the flat
          carbon background depth without moving content. */}
      <div
        aria-hidden
        className="pointer-events-none fixed -top-40 left-1/4 z-0 h-[28rem] w-[28rem] rounded-full bg-acid/[0.07] blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-0 right-0 z-0 h-[24rem] w-[24rem] rounded-full bg-vermilion/[0.05] blur-[140px]"
      />
      <div aria-hidden className="seigaiha fixed inset-0 z-0 opacity-[0.045]" />
      <div
        aria-hidden
        className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#c7f542_1px,transparent_1px),linear-gradient(to_bottom,#c7f542_1px,transparent_1px)] bg-[size:5rem_1rem] opacity-[0.03]"
      />
      <Preloader />
      <Petals />
      <SakuraBranch />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <Hero />
        <Karesansui />
        <About />
        <Experience />
        <Karesansui />
        <Skills />
        <Projects />
        <Journal />
        <Karesansui />
        <EducationCertifications />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <BackToTop />
      <MobileDock />
      <CommandPalette />
      <CustomCursor />
    </div>
    </MotionConfig>
  );
}
