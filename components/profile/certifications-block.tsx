"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalCollections } from "@/components/certifications/external-collections";
import type { Certification } from "@/schemas/profile";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";
import { formatDate } from "@/lib/date";

interface CertificationsBlockProps {
  certifications?: Certification[];
}

export function CertificationsBlock({
  certifications,
}: CertificationsBlockProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.formation;
  const categories = dictionary[locale].certificationCategories;

  if (!certifications || certifications.length === 0) return null;

  const curated = certifications.filter((c) => c.curated);

  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-muted-foreground">
        {t.certificationsIntro}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {curated.map((cert, i) => {
          const href = cert.url ?? (cert.file ? encodeURI(cert.file) : undefined);
          const content = (
            <div className="group flex h-full flex-col gap-3 rounded-2xl bg-brand p-6 text-brand-foreground shadow-xl shadow-brand/40 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/50">
              <Badge variant="secondary" className="w-fit border-white/20 bg-white/15 text-brand-foreground">
                {categories[cert.category].replace(/^\P{L}+/u, "")}
              </Badge>
              <h4 className="text-lg font-semibold leading-snug">{cert.title}</h4>
              <p className="text-sm text-brand-foreground/80">{cert.issuer}</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-brand-foreground/75">
                {cert.date && <span>{formatDate(cert.date, locale)}</span>}
                {href && (
                  <span className="inline-flex items-center gap-1 transition-colors group-hover:text-brand-foreground group-hover:underline underline-offset-4">
                    {t.viewCertificate}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            </div>
          );

          return href ? (
            <Link key={i} href={href} target="_blank" rel="noopener noreferrer">
              {content}
            </Link>
          ) : (
            <div key={i}>{content}</div>
          );
        })}
      </div>

      <ExternalCollections />

      <div className="flex justify-center pt-2">
        <Button variant="outline" asChild>
          <Link href="/certifications">{t.viewAllCertifications}</Link>
        </Button>
      </div>
    </div>
  );
}
