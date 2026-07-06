import { Rocket, Code2 } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import BlockCard from "./BlockCard";

export default function Projects() {
  return (
    <section id="projects" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Projects"
          icon={Rocket}
          iconClassName="text-emerald-400"
        />

        <div className="space-y-5">
          {projects.map((project) => (
            <BlockCard
              key={project.title}
              accentTitle={project.category}
              title={project.title}
              bullets={project.bullets}
              tags={project.tags}
              liveUrl={project.liveUrl}
              icon={Code2}
              iconClassName="pointer-events-none absolute -bottom-4 -right-2 text-white/[0.08] sm:-bottom-2 sm:right-4 sm:size-[140px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
