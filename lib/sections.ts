export const SECTION_DEFS = [
  { key: "about", label: "About" },
  { key: "experience", label: "Experience" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "education", label: "Education" },
  { key: "certificates", label: "Certificates" },
  { key: "achievements", label: "Achievements" },
  { key: "reviews", label: "Reviews" },
  { key: "contact", label: "Contact" },
] as const;

export type SectionKey = (typeof SECTION_DEFS)[number]["key"];

const SECTION_KEYS = SECTION_DEFS.map((s) => s.key) as SectionKey[];

export const DEFAULT_SECTION_ORDER: SectionKey[] = [...SECTION_KEYS];

export function sectionLabel(key: SectionKey) {
  return SECTION_DEFS.find((s) => s.key === key)?.label ?? key;
}

export function isSectionKey(value: string): value is SectionKey {
  return (SECTION_KEYS as string[]).includes(value);
}

export function parseSectionOrder(raw: string): SectionKey[] {
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(raw || "[]");
  } catch {
    parsed = null;
  }

  const order: SectionKey[] = [];
  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      if (typeof item === "string" && isSectionKey(item) && !order.includes(item)) {
        order.push(item);
      }
    }
  }

  for (const key of SECTION_KEYS) {
    if (!order.includes(key)) order.push(key);
  }

  return order;
}
