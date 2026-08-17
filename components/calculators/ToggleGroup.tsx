"use client";

type ToggleGroupProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

const ToggleGroup = ({ label, options, value, onChange }: ToggleGroupProps) => {
  return (
    <div>
      <label className="mb-3 block text-sm text-muted-foreground sm:text-base">
        {label}
      </label>
      <div className="inline-flex rounded-lg border border-border bg-background p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              value === option.value
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ToggleGroup;
