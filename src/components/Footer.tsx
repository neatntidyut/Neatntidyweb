import { Star, Share2, Mail } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-heading text-2xl font-bold">{site.name}</p>
            <p className="mt-4 max-w-sm text-sm text-white/80 leading-relaxed">
              {site.mission}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors"
                aria-label="Social media"
              >
                <Share2 size={20} />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors"
                aria-label="Email us"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wide">
              Company
            </h4>
            <ul className="mt-4 space-y-2">
              {site.footer.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wide">
              Support
            </h4>
            <ul className="mt-4 space-y-2">
              {site.footer.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-sm text-white/70">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-sm font-medium">
            <Star className="h-4 w-4 fill-accent text-accent" />
            {site.rating} {site.ratingLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
