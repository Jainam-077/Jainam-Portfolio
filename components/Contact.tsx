import { Mail, Download } from "lucide-react";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-accent-600/20 via-base-900 to-base-900 p-10 sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
          <div className="relative text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mx-auto max-w-2xl">
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-accent-400 to-accent-violet bg-clip-text text-transparent">
                intelligent
              </span>{" "}
              together.
            </h2>
            <p className="mt-5 text-white/55 max-w-xl mx-auto">
              Open to full-time roles, internships and freelance collaborations.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-500 hover:bg-accent-600 transition-colors text-white text-sm font-medium px-6 py-3"
              >
                <Mail size={15} />
                {profile.email}
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/[0.03] transition-colors text-white text-sm font-medium px-6 py-3"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>

            <p className="mt-6 text-sm sm:text-base text-white/45 font-mono">
              {profile.phone} · {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
