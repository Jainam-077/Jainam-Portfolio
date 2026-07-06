import type { LucideIcon } from "lucide-react";
import { ExternalLink } from "lucide-react";

export default function BlockCard({
  accentTitle,
  title,
  titleBadge,
  headerBadge,
  bullets = [],
  tags = [],
  liveUrl,
  icon: Icon,
  iconClassName = "pointer-events-none absolute -bottom-4 -right-2 text-accent-400/[0.07] sm:-bottom-2 sm:right-4 sm:size-[140px]",
}: {
  accentTitle: string;
  title: string;
  titleBadge?: string;
  headerBadge?: string;
  bullets?: string[];
  tags?: string[];
  liveUrl?: string;
  icon: LucideIcon;
  iconClassName?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-base-850/60 p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-base sm:text-lg font-semibold text-accent-400">
          {accentTitle}
        </p>
        {headerBadge && (
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/10 bg-base-900/80 px-3.5 py-1.5 text-sm sm:text-base text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {headerBadge}
          </span>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
        {titleBadge && (
          <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-accent-400/30 bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-300">
            {titleBadge}
          </span>
        )}
      </div>

      <ul className="mt-5 space-y-2.5">
        {bullets.map((bullet, i) => (
          <li
            key={i}
            className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-white/60"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
            {bullet}
          </li>
        ))}
      </ul>

      {tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-base-950 shadow-[0_0_24px_rgba(255,255,255,0.12)] hover:bg-white/90 transition-colors"
        >
          <ExternalLink size={15} strokeWidth={2.25} />
          Live Preview
        </a>
      )}

      <Icon
        size={120}
        strokeWidth={1}
        className={iconClassName}
        aria-hidden="true"
      />
    </div>
  );
}
