import { clinicPath, portraitPath } from "@/lib/media";
import { faqs, site, siteUrl, topics } from "@/lib/site";

const personId = `${siteUrl}/#didem-ungor-dortkol`;
const practiceId = `${siteUrl}/#klinik`;
const websiteId = `${siteUrl}/#website`;

/** Person, practice and website, linked to each other. Rendered on every page. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        jobTitle: site.roleLong,
        description: site.description,
        url: siteUrl,
        image: `${siteUrl}${portraitPath}`,
        email: `mailto:${site.email}`,
        telephone: site.phoneDisplay,
        knowsLanguage: "tr",
        sameAs: [site.instagram.href],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Doğuş Üniversitesi" },
          { "@type": "CollegeOrUniversity", name: "Okan Üniversitesi" },
          { "@type": "CollegeOrUniversity", name: "Kadir Has Üniversitesi" },
        ],
        knowsAbout: ["Bilişsel Davranışçı Terapi", "Yetişkin terapisi", "Çift terapisi", ...topics.map((topic) => topic.title)],
        worksFor: { "@id": practiceId },
      },
      {
        "@type": "MedicalBusiness",
        "@id": practiceId,
        name: `${site.role} ${site.name}`,
        description: site.description,
        url: siteUrl,
        image: [`${siteUrl}${clinicPath}`, `${siteUrl}/og.png`],
        telephone: site.phoneDisplay,
        email: site.email,
        sameAs: [site.instagram.href],
        founder: { "@id": personId },
        employee: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.street}, ${site.address.building}`,
          addressLocality: site.address.district,
          addressRegion: site.address.city,
          addressCountry: site.address.country,
        },
        areaServed: { "@type": "City", name: "İstanbul" },
        openingHoursSpecification: site.hours
          .filter((entry) => entry.schema)
          .map((entry) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: entry.schema!.days,
            opens: entry.schema!.opens,
            closes: entry.schema!.closes,
          })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `${site.name} | ${site.role}`,
        url: siteUrl,
        inLanguage: "tr-TR",
        publisher: { "@id": personId },
      },
    ],
  };
}

export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbGraph(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Ana Sayfa", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function postGraph(post: { slug: string; title: string; excerpt: string; published_at: string; updated_at: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    inLanguage: "tr-TR",
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };
}
