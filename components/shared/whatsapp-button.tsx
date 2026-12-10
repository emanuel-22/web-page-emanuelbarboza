"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/shared/icons";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=5493874659911&text&type=phone_number&app_absent=0";

export function WhatsAppButton() {
  const Icon = Icons.WhatsApp;
  const { locale } = useLanguage();
  // Hidden over the hero so it doesn't compete with it; shows up once the
  // visitor scrolls into the content.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dictionary[locale].whatsapp.ariaLabel}
      aria-hidden={!visible || undefined}
      tabIndex={visible ? undefined : -1}
      className={cn(
        "fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-300 hover:scale-105 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
    </Link>
  );
}
