import type { ReactNode } from "react";

type ExplanationSectionProps = {
  title: string;
  paragraphs: ReactNode[];
  sideTitle: string;
  sideItems: string[];
};

const ExplanationSection = ({
  title,
  paragraphs,
  sideTitle,
  sideItems,
}: ExplanationSectionProps) => {
  return (
    <div className="rounded-2xl border border-border bg-surface/40 p-8">
      <h2 className="font-heading text-2xl font-bold text-foreground">
        {title}
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 text-sm text-muted-foreground">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-background/40 p-5">
          <h3 className="font-sans text-sm font-semibold text-primary">
            {sideTitle}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {sideItems.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ExplanationSection;
