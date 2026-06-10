"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

function ComparisonSlider({
  before,
  after,
  caption,
}: {
  before: string;
  after: string;
  caption: string;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
        <ReactCompareSlider
          itemOne={
            <ReactCompareSliderImage
              src={before}
              alt="Before cleaning"
              style={{ objectFit: "cover" }}
            />
          }
          itemTwo={
            <ReactCompareSliderImage
              src={after}
              alt="After cleaning"
              style={{ objectFit: "cover" }}
            />
          }
          className="aspect-[4/3] w-full"
        />
        <div className="flex justify-between bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide">
          <span className="text-muted">Before</span>
          <span className="text-primary">After</span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export function BeforeAfter() {
  return (
    <section id="results" className="bg-neutral py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="See the Difference"
          subtitle="Drag the slider to compare before and after our cleaning work."
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {site.beforeAfter.map((item) => (
            <ComparisonSlider
              key={item.id}
              before={item.before}
              after={item.after}
              caption={item.caption}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Placeholder photos — replace files in{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs">
            public/before-after/
          </code>{" "}
          with your own before/after pairs.
        </p>
      </div>
    </section>
  );
}
