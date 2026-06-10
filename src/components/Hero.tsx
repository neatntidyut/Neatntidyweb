import Image from "next/image";
import { Play } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
        <div className="relative z-10">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
            {site.badge}
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Sparkling Homes,{" "}
            <span className="text-primary">Stress-Free Lives</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted leading-relaxed">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#book" variant="primary" as="a">
              Get a Free Quote
            </Button>
            <Button href="#how-it-works" variant="secondary" as="a">
              <Play size={18} className="fill-primary" />
              Watch Process
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl lg:aspect-square">
          <Image
            src="/hero.jpg"
            alt="Bright, clean living room"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
