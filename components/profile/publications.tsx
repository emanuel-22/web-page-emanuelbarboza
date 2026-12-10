"use client";

import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, FileText, GraduationCap, Presentation } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Contact, Publications } from "@/schemas/profile";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";

type Publication = NonNullable<Publications>[number];
type Group = "journal" | "conference" | "thesis" | "other";

const GROUP_ORDER: Group[] = ["journal", "conference", "thesis", "other"];

const groupIcons = {
  journal: BookOpen,
  conference: Presentation,
  thesis: GraduationCap,
  other: FileText,
} as const;

const groupOf = (pub: Publication): Group =>
  pub.type === "journal" || pub.type === "conference" || pub.type === "thesis"
    ? pub.type
    : "other";

// The site owner's name, highlighted in author lists.
const OWN_NAME = /barboza/i;

interface PublicationsSectionProps {
  publications?: Publications;
  contact?: Contact;
  index?: number;
}

export function PublicationsSection({
  publications,
  contact,
  index,
}: PublicationsSectionProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.publications;

  if (!publications || publications.length === 0) return null;

  const scholarUrl = contact?.find((c) => c.network === "GoogleScholar")?.url;

  return (
    <Section
      id="publicaciones"
      index={index}
      title={t.title}
      description={t.description}
    >
      <div className="space-y-10">
        {GROUP_ORDER.map((group) => {
          const items = publications
            .filter((pub) => groupOf(pub) === group)
            .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
          if (items.length === 0) return null;
          const Icon = groupIcons[group];

          return (
            <Reveal key={group}>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                <Icon className="h-4 w-4" aria-hidden />
                {t.groups[group]}
              </h3>
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border/60 bg-card/60">
                {items.map((pub, i) => (
                  <li key={i}>
                    <PublicationRow pub={pub} />
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}

        {scholarUrl && (
          <Link
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {t.scholar}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </Section>
  );
}

function PublicationRow({ pub }: { pub: Publication }) {
  const body = (
    <>
      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="leading-snug font-semibold">{pub.title}</p>
        {pub.authors && pub.authors.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {pub.authors.map((author, i) => (
              <span key={i}>
                {i > 0 && ", "}
                {OWN_NAME.test(author) ? (
                  <span className="font-medium text-foreground">{author}</span>
                ) : (
                  author
                )}
              </span>
            ))}
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          {pub.venue}
          {pub.venue && pub.date && " · "}
          {pub.date && <span className="tabular-nums">{pub.date.slice(0, 4)}</span>}
        </p>
        {pub.note && (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
            <Award className="h-3.5 w-3.5" aria-hidden />
            {pub.note}
          </p>
        )}
      </div>
      {pub.url && (
        <ArrowUpRight
          className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          aria-hidden
        />
      )}
    </>
  );

  return pub.url ? (
    <Link
      href={pub.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 p-4 transition-colors hover:bg-accent/60 sm:p-5"
    >
      {body}
    </Link>
  ) : (
    <div className="flex gap-4 p-4 sm:p-5">{body}</div>
  );
}
