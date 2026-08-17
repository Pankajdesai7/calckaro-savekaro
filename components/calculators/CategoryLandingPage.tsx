import Breadcrumbs from "@/components/Breadcrumbs";
import CalculatorCard from "@/components/CalculatorCard";
import {
  CATEGORIES,
  getCalculatorsByCategory,
  getCalculatorPath,
  type CalculatorCategory,
} from "@/lib/calculators/registry";

const CategoryLandingPage = ({ category }: { category: CalculatorCategory }) => {
  const meta = CATEGORIES[category];
  const calculators = getCalculatorsByCategory(category);

  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.title }]} />

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          {meta.title} Calculators India
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{meta.description}</p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((calc) => (
            <CalculatorCard
              key={calc.slug}
              href={getCalculatorPath(calc)}
              title={calc.title}
              description={calc.shortDescription}
              icon={calc.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryLandingPage;
