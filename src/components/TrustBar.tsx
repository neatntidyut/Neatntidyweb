import { Shield, Smile, Leaf } from "lucide-react";
import { site } from "@/lib/site";

const icons = {
  shield: Shield,
  smile: Smile,
  leaf: Leaf,
};

export function TrustBar() {
  return (
    <section className="border-y border-border bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-4 sm:gap-16 sm:px-6">
        {site.trustItems.map((item) => {
          const Icon = icons[item.icon];
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 text-sm font-medium text-foreground"
            >
              <Icon className="h-6 w-6 text-primary shrink-0" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
