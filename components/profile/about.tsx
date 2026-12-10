"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { About, Contact, Person, CTA } from "@/schemas/profile";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Icons } from "@/components/shared/icons";
import { renderRichText } from "@/lib/rich-text";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";
import Link from "next/link";
import Image from "next/image";

export interface AboutStats {
  talks: number;
  publications: number;
  communities: number;
  certifications: number;
}

interface AboutSectionProps {
  about?: About;
  person: Person;
  contact?: Contact;
  cta?: CTA;
  /** Counts derived from the profile data, so they stay up to date. */
  stats?: AboutStats;
  index?: number;
}

export function AboutSection({
  about,
  person,
  contact,
  cta,
  stats,
  index,
}: AboutSectionProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.about;

  if (!about) return null;

  const paragraphs = (about.bio ?? "").split(/\n\s*\n/).filter(Boolean);
  const socials = contact?.filter((item) => item.type === "social" && item.url) ?? [];
  const photo = person.photo ?? person.avatar;
  const statItems = stats
    ? (Object.keys(t.stats) as (keyof AboutStats)[])
        .map((key) => ({ key, value: stats[key], label: t.stats[key] }))
        .filter((item) => item.value > 0)
    : [];

  return (
    <Section id="sobre-mi" index={index} title={t.title}>
      {/* Full-bleed tinted band: the bio reads as a statement, with the
          key phrases highlighted in the accent color. */}
      <div className="relative left-1/2 w-screen -translate-x-1/2 bg-brand-soft">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,17rem)_1fr] md:items-center md:gap-14 md:py-16">
          {photo && (
            <Reveal
              direction="left"
              className="relative mx-auto w-full max-w-56 overflow-hidden rounded-2xl shadow-xl shadow-black/15 ring-1 ring-black/5 sm:max-w-64 md:mx-0 md:max-w-none"
            >
              <Image
                src={photo}
                alt={person.name}
                width={900}
                height={1200}
                sizes="(min-width: 768px) 272px, 256px"
                className="aspect-3/4 w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </Reveal>
          )}

          <Reveal
            direction="right"
            delay={120}
            className="space-y-5 [&_strong]:font-semibold [&_strong]:text-brand-text"
          >
            {paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-lg leading-relaxed text-foreground md:text-xl"
                    : "leading-relaxed text-muted-foreground md:text-lg"
                }
              >
                {renderRichText(paragraph)}
              </p>
            ))}
          </Reveal>
        </div>
      </div>

      {statItems.length > 0 && (
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 text-center md:grid-cols-4">
          {statItems.map((item) => (
            <div key={item.key} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="text-4xl font-bold tracking-tight text-brand-text tabular-nums md:text-5xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {about.keywords && about.keywords.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {about.keywords.map((keyword, i) => (
            <Badge key={i} variant="secondary">
              {keyword}
            </Badge>
          ))}
        </div>
      )}

      {(cta?.length || socials.length > 0) && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {cta?.map((action, i) => (
            <Button
              key={i}
              variant={action.style === "primary" ? "default" : "outline"}
              asChild
            >
              <Link
                href={action.url}
                target={action.url.startsWith("http") ? "_blank" : undefined}
              >
                {action.label}
              </Link>
            </Button>
          ))}

          {socials.map((social) => {
            const Icon = Icons[social.network];
            return (
              <Button key={social.network} variant="ghost" size="icon" asChild>
                <Link href={social.url!} target="_blank" aria-label={social.network}>
                  <Icon className="h-5! w-5!" />
                </Link>
              </Button>
            );
          })}
        </div>
      )}
    </Section>
  );
}
