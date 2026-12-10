import { ProfilePage } from "@/components/profile/profile-page";
import { profile } from "@/data/profile";
import type { Metadata } from "next";
import { BASE_URL } from "@/lib/env";

export const metadata: Metadata = {
  // Title, description, canonical, Open Graph and Twitter are inherited from
  // the root layout (app/layout.tsx). Only page-specific extras go here.
  keywords: [
    profile.person.name,
    ...(profile.skills?.map((skill) => skill.text) || []),
  ],
};

// Roles where Emanuel was in the audience rather than on stage: those events
// don't belong under `performerIn`.
const NON_PERFORMER_ROLES = /^(asistente|participante)$/i;

const absoluteUrl = (path?: string) =>
  path ? (path.startsWith("http") ? path : `${BASE_URL}${path}`) : undefined;

function talksJsonLd() {
  return (profile.talks ?? [])
    .filter((talk) => !NON_PERFORMER_ROLES.test(talk.role?.trim() ?? ""))
    .map((talk) => ({
      "@type": "Event",
      name: talk.title,
      description: talk.description,
      // Bare years ("2024") aren't useful dates for search engines.
      startDate: talk.date && /^\d{4}-\d{2}/.test(talk.date) ? talk.date : undefined,
      url: talk.url,
      image: absoluteUrl(talk.image),
      superEvent: { "@type": "Event", name: talk.event },
    }));
}

function PersonJsonLd() {
  const sameAs = (profile.contact ?? [])
    .filter((c) => c.type === "social" && c.url)
    .map((c) => c.url as string);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.person.name,
    url: BASE_URL,
    image: `${BASE_URL}${profile.person.avatar ?? ""}`,
    jobTitle: profile.person.headline,
    address: profile.person.location
      ? { "@type": "PostalAddress", addressCountry: profile.person.location }
      : undefined,
    knowsAbout: profile.skills?.map((skill) => skill.text),
    sameAs,
    performerIn: talksJsonLd(),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so no string in the data can close the script tag.
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function Page() {
  return (
    <>
      <PersonJsonLd />
      <ProfilePage />
    </>
  );
}
