import type { Metadata } from "next";
import { SiHuggingface } from "react-icons/si";
import { Reveal } from "@/components/reveal";
import { ProjectList } from "@/components/project-list";
import { SectionLabel } from "@/components/section-label";
import { TypedText } from "@/components/typed-text";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Muwereza Marvin Paul — business websites, web and desktop apps, mobile AI tools and private client builds.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container-site pt-20 sm:pt-32">
        <Reveal>
          <SectionLabel>Selected projects</SectionLabel>
          <div aria-hidden="true" className="mb-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.28em]">
            <span className="node-word">WEB</span>
            <span className="node-word">MOBILE</span>
            <span className="node-word">AI</span>
          </div>
          <h1 className="display max-w-4xl text-4xl sm:text-5xl md:text-6xl">
            <TypedText text="Projects" speed={38} startOnView={false} />
          </h1>
          <TypedText as="p" className="mt-6 max-w-2xl text-lg leading-relaxed text-body-muted" text="A selection of business websites, web and desktop applications, mobile AI tools and learning projects. Public repositories link to their source; projects marked Private are client or personal builds where the code stays closed, but the stack and approach are open to talk through." speed={38} />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={`${site.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-action-blue underline underline-offset-4 hover:text-focus-blue"
            >
              <TypedText text={`Explore @${site.githubHandle} on GitHub`} speed={38} showCursor={false} />
            </a>
            <a
              href={site.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FFD21E] underline underline-offset-4 hover:text-[#ffe066]"
            >
              <SiHuggingface className="h-4 w-4" aria-hidden="true" />
              <TypedText text={`${site.huggingfaceHandle} on Hugging Face`} speed={38} showCursor={false} />
            </a>
          </div>
        </Reveal>
      </section>

      <ProjectList projects={projects} />
    </>
  );
}
