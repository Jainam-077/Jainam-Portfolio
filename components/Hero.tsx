import { Mail, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";
import ViewResumeButton from "./ViewResumeButton";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 px-5 sm:px-8 overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.4] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/70 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {profile.availability}
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.1]">
          <span className="bg-gradient-to-r from-accent-400 via-accent-300 to-accent-violet bg-clip-text text-transparent">
            {profile.fullName}
          </span>
        </h1>

        <p className="mt-2 text-base sm:text-lg font-medium text-accent-400/90">
          {profile.role}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {profile.heroTech.map((tech) => (
            <span
              key={tech}
              className="text-xs rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-white/60"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ViewResumeButton />
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/[0.03] transition-colors text-white text-sm font-medium px-6 py-3"
          >
            <Mail size={15} />
            Get in touch
          </a>
          <a
            href={profile.github}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 w-11 flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 w-11 flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-colors"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
