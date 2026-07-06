import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 py-8 border-t border-white/5">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <p>© 2026 {profile.fullName}</p>
        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            className="hover:text-white/70 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            className="hover:text-white/70 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-white/70 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
