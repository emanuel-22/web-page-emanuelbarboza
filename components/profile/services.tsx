"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Services } from "@/schemas/profile";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";
import {
  Code2,
  RefreshCw,
  ClipboardList,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

interface ServicesSectionProps {
  services?: Services;
  index?: number;
}

const iconMap: Record<string, LucideIcon> = {
  Code2,
  RefreshCw,
  ClipboardList,
  GraduationCap,
};

export function ServicesSection({ services, index }: ServicesSectionProps) {
  const { locale } = useLanguage();
  const t = dictionary[locale].sections.services;

  if (!services || services.length === 0) return null;

  return (
    <Section id="servicios" index={index} title={t.title}>
      <div className="relative left-1/2 w-screen -translate-x-1/2 bg-brand-soft">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service, i) => {
              const Icon = service.icon ? iconMap[service.icon] : undefined;

              return (
                <Reveal
                  key={i}
                  className="h-full"
                  direction={i % 2 === 0 ? "left" : "right"}
                  delay={Math.floor(i / 2) * 120}
                >
                  <div className="group flex h-full gap-5 rounded-2xl bg-brand p-6 text-brand-foreground shadow-xl shadow-brand/40 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/50 md:p-8">
                    {Icon && (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-7 w-7" />
                      </div>
                    )}
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{service.title}</h3>
                      {service.description && (
                        <p className="leading-relaxed text-brand-foreground/85">
                          {service.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="outline" asChild>
              <Link href="/services">{t.viewAll}</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
