import { User } from "lucide-react";
import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="About me"
          icon={User}
          iconClassName="text-sky-400"
        />

        <div className="space-y-5">
          {profile.aboutParagraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-white/60 leading-relaxed text-base sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
