import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./Button";

export function Services() {
  const [residential, deepClean, move] = site.services;

  return (
    <section id="services" className="bg-neutral py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Our Cleaning Services"
          subtitle="Professional cleaning tailored to your home and schedule."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Residential — horizontal card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm sm:flex-row lg:col-span-2">
            <div className="relative aspect-video w-full sm:aspect-auto sm:w-2/5 sm:min-h-[220px]">
              <Image
                src={residential.image}
                alt={residential.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 40vw"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-bold text-foreground">
                {residential.title}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                {residential.description}
              </p>
              <a
                href="#book"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                {residential.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          </article>

          {/* Deep clean — vertical card */}
          <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="relative aspect-[4/3]">
              <Image
                src={deepClean.image}
                alt={deepClean.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-bold text-foreground">
                {deepClean.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {deepClean.description}
              </p>
              <a
                href="#book"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                {deepClean.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          </article>

          {/* Move-in/out — wide card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm sm:flex-row-reverse">
            <div className="relative aspect-video w-full sm:aspect-auto sm:w-1/2 sm:min-h-[240px]">
              <Image
                src={move.image}
                alt={move.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-foreground">
                {move.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {move.description}
              </p>
              <Button href="#book" variant="inverted" as="a" className="mt-4 w-fit text-sm">
                {move.cta}
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
