"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Quote, ExternalLink } from "lucide-react";
import { Contact, Testimonials } from "@/schemas/profile";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";

interface TestimonialsSectionProps {
  testimonials?: Testimonials;
  contact?: Contact;
  index?: number;
}

// Shown before "show all", so the section doesn't dominate the page.
const INITIAL_COUNT = 4;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export function TestimonialsSection({
  testimonials,
  contact,
  index,
}: TestimonialsSectionProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.testimonials;
  const [expanded, setExpanded] = useState(false);

  if (!testimonials || testimonials.length === 0) return null;

  const linkedIn = contact?.find((c) => c.network === "LinkedIn")?.url;
  const recommendationsUrl = linkedIn
    ? `${linkedIn.replace(/\/$/, "")}/details/recommendations/`
    : undefined;
  const visible = expanded
    ? testimonials
    : testimonials.slice(0, INITIAL_COUNT);

  return (
    <Section
      id="recomendaciones"
      index={index}
      title={t.title}
      description={t.description}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((item, i) => (
          <Reveal key={i} delay={(i % INITIAL_COUNT) * 80}>
            <figure className="flex h-full flex-col gap-5 rounded-2xl border border-border/50 bg-card/80 p-6 shadow-xl shadow-black/5 backdrop-blur">
              <Quote className="h-6 w-6 text-muted-foreground/60" aria-hidden />
              <blockquote className="flex-1 leading-relaxed text-foreground/90">
                {item.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3">
                {item.avatar ? (
                  <Image
                    src={item.avatar}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground"
                  >
                    {initials(item.name)}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-tight">{item.name}</p>
                  {item.role && (
                    <p className="text-sm text-muted-foreground">{item.role}</p>
                  )}
                  {item.relation && (
                    <p className="text-xs text-muted-foreground/80">
                      {item.relation}
                    </p>
                  )}
                </div>
                {item.url && (
                  <Link
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.viewOriginal}: ${item.name}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        {testimonials.length > INITIAL_COUNT && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            {expanded ? t.showLess : t.showAll(testimonials.length)}
          </Button>
        )}
        {recommendationsUrl && (
          <Link
            href={recommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {t.viewOriginal}
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </Section>
  );
}
