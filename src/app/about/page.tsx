import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { TypedText } from "@/components/typed-text";
import { site } from "@/lib/site";
import { capabilities } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.fullName} — a software developer in ${site.location}.`,
};

const experience: {
  role: string;
  org: string;
  period: string;
  body: string;
  link?: { label: string; href: string };
}[] = [
  {
    role: "Software Developer",
    org: "Mariz Outsourcing Agency",
    period: "2024 – Present",
    body: "Building and maintaining software solutions for clients, delivering web and application features from requirements through deployment.",
  },
  {
    role: "Data Analysis Intern",
    org: "Codveda Technologies",
    period: "2026 – Present",
    body: "Interning as a data analyst, exploring datasets for patterns and trends that inform strategy and decision-making.",
    link: { label: "codveda.com", href: "https://www.codveda.com" },
  },
  {
    role: "Full-Stack Developer Intern",
    org: "HYSYS Global Solutions",
    period: "2026",
    body: "Completed an internship at HYSYS Global Solutions where I developed their company website — a TypeScript monorepo with complete PRD, design, SEO and analytics documentation.",
  },
  {
    role: "Application & Website Tester",
    org: "Testbirds",
    period: "2026",
    body: "Testing applications and websites for functionality, usability and bugs as part of Testbirds' crowdtesting network.",
    link: { label: "nest.testbirds.com", href: "https://nest.testbirds.com/dashboard" },
  },
  {
    role: "Product Developer",
    org: "Wabz Foods",
    period: "2026",
    body: "Shipped a full-stack food ordering platform with an admin panel and Supabase-backed data layer.",
  },
  {
    role: "AI Applications Developer",
    org: "MaizeGuard",
    period: "2026",
    body: "Built a mobile AI diagnostic for maize leaf disease using Flutter and Gemini vision.",
  },
];

const education: {
  level: string;
  org: string;
  period?: string;
  href?: string;
}[] = [
  {
    level: "Bachelor's Degree in Information Technology",
    org: "Kampala International University",
    period: "2024",
    href: "https://kiu.ac.ug/",
  },
  {
    level: "Advanced Level (A-Level)",
    org: "Kyaddondo Secondary School Matuga",
    href: "https://www.kyaddondossmatugga.ac.ug/",
  },
  {
    level: "Ordinary Level (O-Level)",
    org: "Kyaddondo Secondary School Matuga",
    href: "https://www.kyaddondossmatugga.ac.ug/",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-site pt-20 sm:pt-32">
        <Reveal>
          <SectionLabel>About me</SectionLabel>
        </Reveal>
        <div className="grid items-start gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal delay={100}>
              <h1 className="display max-w-4xl text-4xl sm:text-5xl md:text-6xl">
                <TypedText text="I build software that respects the person using it." speed={38} startOnView={false} />
              </h1>
            </Reveal>
            <div className="mt-10 max-w-2xl">
              <Reveal delay={220}>
                <p className="text-lg leading-relaxed text-body-muted">
                  I&rsquo;m {site.fullName}, a {site.title.toLowerCase()} in{" "}
                  {site.location}. My work sits at the intersection of
                  full-stack web, mobile and AI — products that are documented
                  before they are built, and kept deliberately simple once they
                  are.
                </p>
              </Reveal>
              <Reveal delay={340}>
                <TypedText as="p" className="mt-6 text-lg leading-relaxed text-body-muted" text="From food ordering platforms to mobile AI diagnostics, I care about the details most people never see: typed data, honest interfaces and systems that hold up under real use." speed={38} />
              </Reveal>
            </div>
          </div>
          <Reveal variant="slide-right" delay={200} className="lg:col-span-1">
            <div className="glass-card about-portrait-frame overflow-hidden rounded-lg">
              <Image
                src="/images/3dm-transparent.png"
                alt={`${site.fullName}, ${site.title}`}
                width={1254}
                height={1205}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="about-portrait aspect-square w-full object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-20">
        <Reveal variant="slide-left">
          <div className="glass-card flex flex-col justify-between gap-8 rounded-lg p-8 sm:max-w-md lg:max-w-sm">
            <div>
              <p className="mono-label mb-4 text-body-muted"><TypedText text="Profile" speed={38} /></p>
              <p className="text-sm leading-relaxed text-body-muted">
                <TypedText text={site.fullName} speed={38} showCursor={false} /><br />
                <TypedText text={site.title} speed={38} showCursor={false} /><br />
                <TypedText text={site.location} speed={38} showCursor={false} /><br />
                <span className="mt-4 block border-t border-hairline pt-4">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Religion</span>
                  <TypedText text="Catholic" speed={38} showCursor={false} />
                </span>
                <span className="mt-3 block">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Date of birth</span>
                  <TypedText text="5 September 2002" speed={38} showCursor={false} />
                </span>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-action-blue underline underline-offset-4 hover:text-focus-blue">
                  <TypedText text={site.phone} speed={38} showCursor={false} />
                </a>
              </p>
            </div>
            <div>
              <p className="mono-label mb-4 text-body-muted"><TypedText text="Links" speed={38} /></p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action-blue underline underline-offset-4 hover:text-focus-blue"
                  >
                    GitHub · {site.githubHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={site.huggingface}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action-blue underline underline-offset-4 hover:text-focus-blue"
                  >
                    Hugging Face · {site.huggingfaceHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action-blue underline underline-offset-4 hover:text-focus-blue"
                  >
                    <TypedText text="LinkedIn" speed={38} showCursor={false} />
                  </a>
                </li>
                <li>
                  <Link
                    href="/resume"
                    className="text-action-blue underline underline-offset-4 hover:text-focus-blue"
                  >
                    <TypedText text="Resume (CV)" speed={38} showCursor={false} />
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-action-blue underline underline-offset-4 hover:text-focus-blue"
                  >
                    <TypedText text="Email" speed={38} showCursor={false} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border-light bg-pale-blue/50 py-20">
        <div className="container-site">
          <Reveal>
            <SectionLabel>Capabilities</SectionLabel>
            <div aria-hidden="true" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.28em]">
              <span className="node-word">STRATEGY</span>
              <span className="node-word">CRAFT</span>
              <span className="node-word">IMPACT</span>
            </div>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3">
            {capabilities.map((cap, i) => (
              <Reveal key={cap.title} variant="zoom" delay={i * 120} className="h-full">
                <div className="flex h-full flex-col gap-3 bg-surface p-8 transition-transform duration-300 hover:-translate-y-1">
                  <h3 className="text-2xl text-ink"><TypedText text={cap.title} speed={38} /></h3>
                  <TypedText as="p" className="flex-1 text-sm leading-relaxed text-body-muted" text={cap.body} speed={38} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-24">
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
        </Reveal>
        <div className="border-t border-hairline">
          {experience.map((item, i) => (
            <Reveal key={item.role} variant="blur" delay={i * 100}>
              <div className="grid gap-2 border-b border-hairline py-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h3 className="text-xl text-ink"><TypedText text={item.role} speed={38} /></h3>
                  <p className="mt-1 text-sm text-body-muted"><TypedText text={item.org} speed={38} /></p>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-body-muted md:col-span-6">
                  <TypedText text={item.body} speed={38} />
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-action-blue underline underline-offset-4 hover:text-focus-blue"
                    >
                      {item.link.label}
                    </a>
                  )}
                </p>
                <p className="mono-label text-body-muted md:col-span-1 md:text-right">
                  <TypedText text={item.period} speed={38} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site py-24">
        <Reveal>
          <SectionLabel>Education</SectionLabel>
        </Reveal>
        <div className="border-t border-hairline">
          {education.map((item, i) => (
            <Reveal key={item.level} variant="blur" delay={i * 100}>
              <div className="grid gap-2 border-b border-hairline py-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h3 className="text-xl text-ink"><TypedText text={item.level} speed={38} /></h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm text-action-blue underline underline-offset-4 hover:text-focus-blue"
                    >
                      <TypedText text={item.org} speed={38} showCursor={false} />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-body-muted"><TypedText text={item.org} speed={38} /></p>
                  )}
                </div>
                {item.period && (
                  <p className="mono-label text-body-muted md:col-span-7 md:text-right">
                    <TypedText text={item.period} speed={38} />
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site pb-24 text-center">
        <Reveal>
          <h2 className="display text-3xl sm:text-4xl">
            <TypedText text="Want to know more?" speed={38} />
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-accent-dark sm:w-auto"
          >
            <TypedText text="Contact me" speed={38} showCursor={false} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
