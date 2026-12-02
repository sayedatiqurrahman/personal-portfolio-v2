import type { Experience } from "@/lib/types";

function formatRange(exp: Experience) {
  const end = exp.current ? "Present" : exp.endDate;
  if (exp.startDate && end) return `${exp.startDate} - ${end}`;
  return exp.startDate || end;
}

export default function Experience({ experience }: { experience: Experience[] }) {
  if (!experience.length) return null;

  return (
    <section className="max-w-container-max mx-auto px-6 py-section-padding" id="experience">
      <h2 className="font-headline-md text-headline-md text-primary mb-12">
        cat /var/log/experience
      </h2>
      <div className="relative">
        <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-outline-variant/60" aria-hidden="true" />
        <div className="space-y-6">
          {experience.map((exp) => {
            const skills = exp.skills
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
            const range = formatRange(exp);

            return (
              <div key={exp.id} className="relative pl-12 md:pl-16">
                <span className="absolute left-0 top-6 w-8 h-8 md:w-12 md:h-12 rounded bg-surface-container-high border border-primary/30 flex items-center justify-center overflow-hidden text-primary font-bold text-sm">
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

                <div className="terminal-border p-6 bg-surface-container-low">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 mb-3">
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
                      <span className="text-on-surface-variant text-sm font-code-sm shrink-0">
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
