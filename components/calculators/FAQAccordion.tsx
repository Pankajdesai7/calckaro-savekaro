export type FAQ = {
  question: string;
  answer: string;
};

const FAQAccordion = ({ faqs }: { faqs: FAQ[] }) => {
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-xl border border-border bg-surface/40 p-5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans font-semibold text-primary [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="shrink-0 text-xl leading-none text-primary transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
};

export default FAQAccordion;
