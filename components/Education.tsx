import { GraduationCap, Award } from "lucide-react";
import { certifications, education } from "@/lib/data";

function TimelineColumn({
  items,
  accent,
  renderItem,
}: {
  items: typeof education | typeof certifications;
  accent: "violet" | "rose";
  renderItem: (item: (typeof education)[0] | (typeof certifications)[0]) => {
    title: string;
    subtitle: string;
    meta?: string;
  };
}) {
  const dotClass =
    accent === "violet"
      ? "bg-violet-400 ring-violet-400/20"
      : "bg-rose-400 ring-rose-400/20";
  const lineClass =
    accent === "violet" ? "bg-violet-400/40" : "bg-rose-400/40";

  return (
    <div className="relative">
      <div
        className={`absolute left-[5px] top-2 bottom-2 w-px ${lineClass}`}
        aria-hidden="true"
      />
      <ul className="space-y-8">
        {items.map((item) => {
          const { title, subtitle, meta } = renderItem(item);
          return (
            <li key={title} className="relative pl-8">
              <span
                className={`absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-base-950 ${dotClass}`}
                aria-hidden="true"
              />
              <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                {title}
              </h3>
              <p className="mt-1 text-sm text-white/50">{subtitle}</p>
              {meta && <p className="mt-1 text-sm text-white/40">{meta}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <GraduationCap size={22} className="text-violet-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Education
              </h2>
            </div>
            <TimelineColumn
              items={education}
              accent="violet"
              renderItem={(ed) => {
                const item = ed as (typeof education)[0];
                return {
                  title: item.degree,
                  subtitle: item.school,
                  meta: [item.period, item.location, item.detail]
                    .filter(Boolean)
                    .join(" · "),
                };
              }}
            />
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <Award size={22} className="text-rose-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Certifications
              </h2>
            </div>
            <TimelineColumn
              items={certifications}
              accent="rose"
              renderItem={(cert) => {
                const item = cert as (typeof certifications)[0];
                return {
                  title: item.title,
                  subtitle: item.issuer,
                };
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
