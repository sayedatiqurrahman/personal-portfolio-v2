import type { Experience as ExperienceItem } from "@/lib/types";

type Layout = "single" | "double";

function formatRange(exp: ExperienceItem) {
  const end = exp.current ? "Present" : exp.endDate;
  if (exp.startDate && end) return `${exp.startDate} - ${end}`;
  return exp.startDate || end;
}

function ExperienceCard({ exp }: { exp: ExperienceItem }) {
  const skills = exp.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const range = formatRange(exp);

  return (
    <div className="terminal-border p-5 bg-surface-container-low">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-3">
        <div>
          <h3 className="text-on-surface font-bold text-lg">{exp.role || exp.company}</h3>
          <p className="text-primary font-code-sm">
            {exp.companyUrl ? (
              <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {exp.company}
              </a>
            ) : (
              exp.company
            )}
            {exp.employmentType ? ` · ${exp.employmentType}` : ""}
          </p>
        </div>
        {range && (
          <span className="text-on-surface-variant text-sm font-code-sm shrink-0 sm:text-right">
            {range}
          </span>
        )}
      </div>

      {(exp.location || exp.workMode) && (
        <p className="text-on-surface-variant text-sm font-code-sm mb-2">
          {[exp.location, exp.workMode].filter(Boolean).join(" · ")}
        </p>
      )}

      {exp.description && (
        <p className="text-on-surface-variant mt-2 whitespace-pre-line">{exp.description}</p>
      )}

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center bg-primary/10 text-primary border border-primary/20 rounded px-2 py-0.5 text-xs font-code-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CompanyNode({ exp, className }: { exp: ExperienceItem; className: string }) {
  return (
    <span className={`absolute top-6 w-8 h-8 md:w-12 md:h-12 rounded bg-surface-container-high border border-primary/30 flex items-center justify-center overflow-hidden text-primary font-bold text-sm z-10 ${className}`}>
      {exp.companyLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={exp.companyLogo}
          alt={exp.company}
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      ) : (
        exp.company.charAt(0).toUpperCase()
      )}
    </span>
  );
}

function SingleTimeline({ experience }: { experience: ExperienceItem[] }) {
  return (
    <div className="relative">
      <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-outline-variant/60" aria-hidden="true" />
      <div className="space-y-6">
        {experience.map((exp) => (
          <div key={exp.id} className="relative pl-12 md:pl-16">
            <CompanyNode exp={exp} className="left-4 md:left-6 -translate-x-1/2" />
            <ExperienceCard exp={exp} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DoubleTimeline({ experience }: { experience: ExperienceItem[] }) {
  const left = experience.filter((_, i) => i % 2 === 0);
  const right = experience.filter((_, i) => i % 2 === 1);

  return (
    <div className="relative">
      <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-outline-variant/60" aria-hidden="true" />
      <div className="grid grid-cols-2 gap-20">
        <div className="space-y-6">
          {left.map((exp) => (
            <div key={exp.id} className="relative">
              <span className="absolute left-full top-12 w-10 h-px bg-primary/40" aria-hidden="true" />
              <span className="absolute left-full top-12 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60" aria-hidden="true" />
              <CompanyNode exp={exp} className="left-full ml-10 -translate-x-1/2" />
              <ExperienceCard exp={exp} />
            </div>
          ))}
        </div>
        <div className="space-y-6 pt-16">
          {right.map((exp) => (
            <div key={exp.id} className="relative">
              <span className="absolute right-full top-12 w-10 h-px bg-primary/40" aria-hidden="true" />
              <span className="absolute right-full top-12 w-1.5 h-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60" aria-hidden="true" />
              <CompanyNode exp={exp} className="right-full mr-10 translate-x-1/2" />
              <ExperienceCard exp={exp} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience({
  experience,
  layout = "single",
}: {
  experience: ExperienceItem[];
  layout?: Layout;
}) {
  if (!experience.length) return null;

  return (
    <section className="max-w-container-max mx-auto px-6 py-section-padding" id="experience">
      <h2 className="font-headline-md text-headline-md text-primary mb-12">
        cat /var/log/experience
      </h2>

      {layout === "double" ? (
        <>
          <div className="md:hidden">
            <SingleTimeline experience={experience} />
          </div>
          <div className="hidden md:block">
            <DoubleTimeline experience={experience} />
          </div>
        </>
      ) : (
        <SingleTimeline experience={experience} />
      )}
    </section>
  );
}
