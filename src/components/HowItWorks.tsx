import { Calendar, Sparkles, SprayCan } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

const icons = {
  calendar: Calendar,
  vacuum: SprayCan,
  sparkle: Sparkles,
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="How It Works"
          subtitle="Three simple steps to a cleaner home."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-12 hidden h-0.5 bg-border md:block"
            aria-hidden
          />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {site.steps.map((step, index) => {
              const Icon = icons[step.icon];
              return (
                <li key={step.title} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-primary/10 shadow-sm">
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                  <span className="mt-2 text-xs font-semibold text-muted">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
