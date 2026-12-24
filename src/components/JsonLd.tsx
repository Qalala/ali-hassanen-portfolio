import { profile, siteUrl } from "@/data/profile";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: "Software Engineering Graduate",
    email: profile.email,
    telephone: profile.phoneTel,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Giza",
      addressCountry: "EG",
    },
    sameAs: [profile.github, profile.linkedin, profile.instagram],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "MSA University" },
      { "@type": "CollegeOrUniversity", name: "University of Greenwich" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
