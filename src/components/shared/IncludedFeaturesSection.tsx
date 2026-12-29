import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface FeatureCategory {
  icon: LucideIcon;
  title: string;
  items: string[];
  wide?: boolean;
}

interface IncludedFeaturesSectionProps {
  badgeLabel: string;
  title: string;
  subtitle?: string;
  categories: FeatureCategory[];
}

export function IncludedFeaturesSection({ badgeLabel, title, subtitle, categories }: IncludedFeaturesSectionProps) {
  const gridColsClass = categories.length <= 2 ? "md:grid-cols-2 max-w-4xl" : "md:grid-cols-2 lg:grid-cols-3 max-w-6xl";

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {badgeLabel}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold mb-4 text-foreground">{title}</h2>
          {subtitle && <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{subtitle}</p>}
        </div>

        <div className={`grid ${gridColsClass} gap-6 mx-auto`}>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`rounded-2xl border border-border bg-gradient-to-br from-slate-100 to-primary/10 p-6 lg:p-8 shadow-sm ${
                  category.wide ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-mono font-bold text-foreground">{category.title}</h3>
                </div>
                <ul className={category.wide ? "columns-1 sm:columns-2 lg:columns-3 gap-x-8" : "space-y-2.5"}>
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 break-inside-avoid mb-2.5">
                      <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}