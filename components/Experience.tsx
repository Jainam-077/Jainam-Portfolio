import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import BlockCard from "./BlockCard";

export default function Experience() {
  return (
    <section id="experience" className="px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Work experience"
          icon={Briefcase}
          iconClassName="text-violet-400"
        />

        <div className="space-y-5">
          {experience.map((job) => (
            <BlockCard
              key={`${job.company}-${job.period}`}
              accentTitle={
                job.companyLocation
                  ? `${job.company} · ${job.companyLocation}`
                  : job.company
              }
              title={job.role}
              titleBadge={job.roleBadge}
              headerBadge={job.period}
              bullets={job.bullets}
              icon={Briefcase}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
