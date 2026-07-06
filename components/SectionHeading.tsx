import type { LucideIcon } from "lucide-react";

export default function SectionHeading({
  title,
  icon: Icon,
  iconClassName = "text-accent-400",
}: {
  title: string;
  icon?: LucideIcon;
  iconClassName?: string;
}) {
  if (Icon) {
    return (
      <div className="mb-10 flex items-center gap-2.5">
        <Icon size={22} className={iconClassName} />
        <h2 className="text-xl sm:text-2xl font-bold text-white">{title}</h2>
      </div>
    );
  }

  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl sm:text-[2.75rem] font-bold tracking-tight text-white">
        <span className="bg-gradient-to-b from-white to-white/75 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent-400/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-400/80" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent-400/50" />
      </div>
    </div>
  );
}
