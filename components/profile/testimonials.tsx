"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Quote } from "lucide-react";
import { Contact, Testimonials } from "@/schemas/profile";
import { Section } from "@/components/shared/section";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Testimonial = NonNullable<Testimonials>[number];

interface TestimonialsSectionProps {
  testimonials?: Testimonials;
  contact?: Contact;
  index?: number;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

/**
 * Carousel with the current recommendation highlighted in the accent color
 * and its neighbours faded at the sides (desktop). No autoplay: visitors
 * move through it with the arrows, the dots, or by clicking a side card.
 */
export function TestimonialsSection({
  testimonials,
  contact,
  index,
}: TestimonialsSectionProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.testimonials;
  const [current, setCurrent] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const total = testimonials.length;
  const at = (offset: number) => (current + offset + total) % total;
  const go = (offset: number) => setCurrent(at(offset));
  const active = testimonials[current];

  const linkedIn = contact?.find((c) => c.network === "LinkedIn")?.url;
  const recommendationsUrl = linkedIn
    ? `${linkedIn.replace(/\/$/, "")}/details/recommendations/`
    : undefined;

  return (
    <Section
      id="recomendaciones"
      index={index}
      title={t.title}
      description={t.description}
    >
      <div className="relative left-1/2 w-screen -translate-x-1/2 bg-brand-soft">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={t.carousel}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
            className="relative"
          >
            <div className="grid items-start gap-6 md:grid-cols-[1fr_1.4fr_1fr] md:gap-8">
              {total > 2 && (
                <SideCard
                  item={testimonials[at(-1)]}
                  onSelect={() => go(-1)}
                  label={t.prev}
                />
              )}

              <div className="flex flex-col items-center" aria-live="polite">
                <figure
                  key={current}
                  className="animate-fade-in-up w-full rounded-2xl bg-brand p-6 text-brand-foreground shadow-xl shadow-brand/40 ring-1 ring-black/5 sm:p-8"
                >
                  <Quote className="mb-3 h-8 w-8 opacity-60" aria-hidden />
                  <blockquote className="leading-relaxed italic">
                    {active.quote}
                  </blockquote>
                  <figcaption className="sr-only">
                    {active.name}
                    {active.role && `, ${active.role}`}
                  </figcaption>
                </figure>

                {/* Connector from the card to the author, as in a speech bubble. */}
                <span className="h-8 w-px bg-brand" aria-hidden />
                <Author item={active} />
              </div>

              {total > 1 && (
                <SideCard
                  item={testimonials[at(1)]}
                  onSelect={() => go(1)}
                  label={t.next}
                />
              )}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <ArrowButton onClick={() => go(-1)} label={t.prev}>
                <ChevronLeft className="h-5 w-5" />
              </ArrowButton>

              <div className="flex items-center gap-2">
                {testimonials.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={t.goTo(i + 1)}
                    aria-current={i === current || undefined}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === current
                        ? "w-6 bg-brand"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60",
                    )}
                  />
                ))}
              </div>

              <ArrowButton onClick={() => go(1)} label={t.next}>
                <ChevronRight className="h-5 w-5" />
              </ArrowButton>
            </div>
            <p className="sr-only" aria-live="polite">
              {t.position(current + 1, total)}
            </p>
          </div>

          {recommendationsUrl && (
            <div className="mt-6 flex justify-center">
              <Link
                href={recommendationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-brand-text hover:underline"
              >
                {t.viewOriginal}
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

/** A neighbouring recommendation, faded; clicking it brings it to the center. */
function SideCard({
  item,
  onSelect,
  label,
}: {
  item: Testimonial;
  onSelect: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${label}: ${item.name}`}
      className="group hidden gap-3 pt-6 text-left md:flex"
    >
      <Quote
        className="h-7 w-7 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-brand-text"
        aria-hidden
      />
      <span className="line-clamp-6 text-sm leading-relaxed text-muted-foreground/80 italic transition-colors group-hover:text-muted-foreground">
        {item.quote}
      </span>
    </button>
  );
}

function Author({ item }: { item: Testimonial }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span
        aria-hidden
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand bg-background text-base font-semibold text-brand-text"
      >
        {initials(item.name)}
      </span>
      <p className="mt-3 font-semibold">{item.name}</p>
      {item.role && (
        <p className="text-sm text-muted-foreground">{item.role}</p>
      )}
      {item.relation && (
        <p className="text-xs text-muted-foreground/80">{item.relation}</p>
      )}
    </div>
  );
}

function ArrowButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-brand-foreground"
    >
      {children}
    </button>
  );
}
