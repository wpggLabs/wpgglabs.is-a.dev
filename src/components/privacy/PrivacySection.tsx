import type { PrivacySection as PrivacySectionType } from "@/content/privacy/types";

type PrivacySectionProps = {
  section: PrivacySectionType;
};

export function PrivacySection({ section }: PrivacySectionProps) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <h2 className="mb-4 text-lg font-medium tracking-tight text-white">
        {section.title}
      </h2>
      <div className="space-y-4 text-sm leading-7 text-zinc-400">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
