import {
  Brain,
  Server,
  Layers,
  Users,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const categoryConfig: Record<
  string,
  { icon: LucideIcon; iconClass: string; boxClass: string }
> = {
  "AI / ML": {
    icon: Brain,
    iconClass: "text-violet-400",
    boxClass: "bg-violet-500/10 border-violet-500/20",
  },
  Backend: {
    icon: Server,
    iconClass: "text-sky-400",
    boxClass: "bg-sky-500/10 border-sky-500/20",
  },
  "Tools & Data": {
    icon: Layers,
    iconClass: "text-amber-400",
    boxClass: "bg-amber-500/10 border-amber-500/20",
  },
  "Soft Skills": {
    icon: Users,
    iconClass: "text-emerald-400",
    boxClass: "bg-emerald-500/10 border-emerald-500/20",
  },
};

export default function Skills() {
  const entries = Object.entries(skills);

  return (
    <section id="skills" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Technical expertise"
          icon={Cpu}
          iconClassName="text-amber-400"
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {entries.map(([category, items]) => {
            const config = categoryConfig[category] ?? {
              icon: Layers,
              iconClass: "text-accent-400",
              boxClass: "bg-accent-500/10 border-accent-500/20",
            };
            const Icon = config.icon;

            return (
              <div
                key={category}
                className="rounded-2xl border border-white/10 bg-base-850/80 p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${config.boxClass}`}
                  >
                    <Icon size={18} className={config.iconClass} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="text-sm font-medium rounded-lg border border-white/10 bg-base-800/90 px-3.5 py-2 text-white/85 transition-all duration-200 hover:border-sky-400 hover:bg-sky-500/[0.08] hover:text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
