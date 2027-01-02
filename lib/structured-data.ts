import type { StaticImageData } from "next/image";
import { coverName } from "@/lib/post-keywords";
import { clinicImages, clinicLeadImage, logoImage, portraitImage } from "@/lib/media";
import { defaultTitle } from "@/lib/metadata";
import { coverPath, coverShapes, type CoverShape } from "@/lib/cover-path";
import { postDescription } from "@/lib/post-descriptions";
import { faqFromMarkdown } from "@/lib/post-faq";
import {
  conditionsInTitle,
  externalCitations,
  internalPostLinks,
  onlineSessionSentence,
  postAbstract,
  postHeadings,
  timeRequired,
} from "@/lib/post-jsonld";
import { postCategory, categories, type Category } from "@/lib/blog-categories";
import { videoEmbed, videoPage, videosIn, videoThumbnail, type Video } from "@/lib/videos";
import type { GlossaryTerm } from "@/lib/glossary";
import type { Content } from "@/lib/content-schema";
import { approach, awards, certificateIssuer, certificates, credentials, mapsPlace, schemaTitle, serviceKinds, site, siteUrl, trainings, universities } from "@/lib/site";

/*
 * What search engines are told about the site, as one linked graph per page.
 *
 * Every page describes itself (what kind of page it is, where it sits, what
 * it is about) and carries the same description of the practice, of Didem
 * Üngör Dörtkol and of the services. The nodes point at each other by "@id",
 * so a search engine reads them as one person, one practice and one site
 * however many pages it visits.
 *
 * Nothing here may say more than the pages do: no ratings, no prices, no
 * service or title that a visitor cannot read on the site. The contact
 * details, hours, services, topics and questions come from the same content
 * the pages show (lib/content.ts), so a change in the panel reaches both.
 */

type Node = Record<string, unknown>;
type Crumb = { name: string; path: string };
type Picture = { path: string; name: string; alt: string; src?: StaticImageData; width?: number; height?: number };

const language = "tr-TR";

/** The full address of a path on the site. */
export function absoluteUrl(path: string) {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
}

const ids = {
  website: `${siteUrl}/#website`,
  practice: `${siteUrl}/#klinik`,
  person: `${siteUrl}/#didem-ungor-dortkol`,
  approach: `${siteUrl}/terapi-yaklasimim#bdt`,
  blog: `${siteUrl}/blog#blog`,
  glossary: `${siteUrl}/sozluk#sozluk`,
  videos: `${siteUrl}/video#videolar`,
  term: (slug: string) => `${siteUrl}/sozluk#${slug}`,
  service: (slug: string) => `${siteUrl}/calisma-alanlarim#${slug}`,
  page: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
  article: (path: string) => `${absoluteUrl(path)}#article`,
  posts: (path: string) => `${absoluteUrl(path)}#yazilar`,
  online: (path: string) => `${absoluteUrl(path)}#online-gorusme`,
  /** A picture is identified by its own address. */
  picture: (picture: Picture) => absoluteUrl(picture.path),
};

const ref = (id: string) => ({ "@id": id });
const cityNode = ({ contact }: Content) => ({ "@type": "City", name: contact.address.city });

function pictureNode(picture: Picture): Node {
  const url = ids.picture(picture);
  return {
    "@type": "ImageObject",
    "@id": url,
    name: picture.name,
    url,
    contentUrl: url,
    width: picture.src?.width ?? picture.width,
    height: picture.src?.height ?? picture.height,
    caption: picture.alt,
    inLanguage: language,
    ...pictureRights,
  };
}

/*
 * The credit and copyright line the site's footer shows, carried by every
 * picture of the site. The terms are written out on /gorsel-kullanim; using a
 * picture needs permission, which is asked for through the contact page. The
 * site owner confirmed that the photographs and the logo are hers, so she is
 * named as their creator.
 */
const pictureRights = {
  creditText: `Klinik Psikolog ${site.name}`,
  copyrightNotice: `© Klinik Psikolog ${site.name}`,
  copyrightHolder: ref(ids.person),
  creator: ref(ids.person),
  license: absoluteUrl("/gorsel-kullanim"),
  acquireLicensePage: absoluteUrl("/gorsel-kullanim"),
};

const practicePictures: Picture[] = [clinicLeadImage, ...clinicImages];

function websiteNode(content: Content): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    name: `${site.name} | ${site.role}, ${content.contact.address.district}`,
    alternateName: [site.name, `${site.role} ${site.name}`],
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: language,
    publisher: ref(ids.practice),
    copyrightHolder: ref(ids.person),
    // The blog's search box; see components/blog-search.tsx.
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/blog")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

function practiceNode(content: Content): Node {
  const { contact, hours, areas } = content;
  return {
    "@type": ["MedicalClinic", "MedicalBusiness", "ProfessionalService", "Organization"],
    "@id": ids.practice,
    name: `${schemaTitle} ${site.name}`,
    alternateName: `${site.role} ${site.name}`,
    description: site.description,
    url: absoluteUrl("/"),
    logo: ref(ids.picture(logoImage)),
    image: practicePictures.map((picture) => ref(ids.picture(picture))),
    telephone: contact.phoneE164,
    email: contact.email,
    sameAs: [contact.instagram.href, mapsPlace.url, mapsPlace.cidUrl],
    founder: ref(ids.person),
    employee: ref(ids.person),
    knowsLanguage: "tr",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${contact.address.street}, ${contact.address.building}`,
      addressLocality: contact.address.district,
      addressRegion: contact.address.city,
      postalCode: mapsPlace.postalCode,
      addressCountry: contact.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: mapsPlace.latitude, longitude: mapsPlace.longitude },
    hasMap: mapsPlace.url,
    areaServed: [
      cityNode(content),
      { "@type": "AdministrativeArea", name: contact.address.district },
      { "@type": "Country", name: "Türkiye" },
    ],
    openingHoursSpecification: hours.spec.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days.map((day) => `https://schema.org/${day}`),
      opens: entry.opens,
      closes: entry.closes,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Randevu ve bilgi talebi",
      telephone: contact.phoneE164,
      email: contact.email,
      url: contact.whatsappHref,
      availableLanguage: "tr",
      areaServed: contact.address.country,
    },
    knowsAbout: [approach.name, ...areas.topics.map((topic) => topic.title)],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Çalışma alanları",
      itemListElement: areas.services.map((service) => ({ "@type": "Offer", itemOffered: ref(ids.service(service.slug)) })),
    },
  };
}

function serviceNodes(content: Content): Node[] {
  return content.areas.services.map((service) => ({
    "@type": "Service",
    "@id": ids.service(service.slug),
    name: service.title,
    description: `${service.summary} ${service.detail}`,
    url: ids.service(service.slug),
    provider: ref(ids.practice),
    areaServed: cityNode(content),
    audience: { "@type": "PeopleAudience", audienceType: service.audience, suggestedMinAge: 18 },
    availableChannel: {
      "@type": "ServiceChannel",
      name: "Klinikte yüz yüze görüşme",
      serviceLocation: ref(ids.practice),
      serviceUrl: absoluteUrl("/randevu"),
    },
  }));
}

function approachNode(): Node {
  return {
    "@type": "PsychologicalTreatment",
    "@id": ids.approach,
    name: approach.name,
    alternateName: approach.short,
    description: approach.definition,
    url: absoluteUrl("/terapi-yaklasimim"),
  };
}

/**
 * Didem Üngör Dörtkol. The short form names her and links her to the
 * practice; the full form adds her schooling, titles and certificates, and is
 * used on the two pages where a visitor can read them.
 */
function personNode(content: Content, full: boolean): Node {
  const { contact, areas } = content;
  const person: Node = {
    "@type": "Person",
    "@id": ids.person,
    name: site.name,
    jobTitle: schemaTitle,
    description: site.description,
    url: absoluteUrl("/hakkimda"),
    image: ref(ids.picture(portraitImage)),
    knowsLanguage: "tr",
    sameAs: [contact.instagram.href, mapsPlace.url],
    worksFor: ref(ids.practice),
  };
  if (!full) return person;

  const university = (name: string) => {
    const match = universities.find((entry) => entry.name === name);
    return { "@type": "CollegeOrUniversity", name, ...(match ? { url: match.url } : {}) };
  };

  return {
    ...person,
    mainEntityOfPage: absoluteUrl("/hakkimda"),
    telephone: contact.phoneE164,
    email: contact.email,
    workLocation: ref(ids.practice),
    hasOccupation: { "@type": "Occupation", name: site.role, occupationLocation: cityNode(content) },
    alumniOf: universities.map((entry) => university(entry.name)),
    award: [...awards],
    hasCredential: [
      ...credentials.map((credential) => ({
        "@type": "EducationalOccupationalCredential",
        name: credential.name,
        credentialCategory: credential.category,
        ...(credential.level ? { educationalLevel: credential.level } : {}),
        recognizedBy: university(credential.issuer),
      })),
      ...certificates.map((certificate) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${certificate} uygulayıcı sertifikası`,
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: certificateIssuer.name, url: certificateIssuer.url },
      })),
    ],
    knowsAbout: [
      ref(ids.approach),
      ...areas.services.map((service) => service.title),
      ...areas.topics.map((topic) => topic.title),
      ...trainings,
      "MMPI",
      "WISC-R",
    ],
  };
}

/**
 * The nodes every page carries. A slim page (the blog and its posts) keeps
 * only the site, the practice, Didem Üngör Dörtkol and their two pictures; the
 * services, the approach and the clinic photographs are described on the
 * pages that show them and reached from here by their "@id".
 */
function siteNodes(content: Content, fullPerson: boolean, slim: boolean): Node[] {
  if (slim) return [websiteNode(content), practiceNode(content), personNode(content, false), ...[logoImage, portraitImage].map(pictureNode)];
  return [
    websiteNode(content),
    practiceNode(content),
    personNode(content, fullPerson),
    ...serviceNodes(content),
    approachNode(),
    ...[logoImage, portraitImage, ...practicePictures].map(pictureNode),
  ];
}

function breadcrumbNode(path: string, trail: Crumb[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: [{ name: "Ana Sayfa", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type PageInput = {
  path: string;
  /** The page's own title, without the site name. The home page leaves it out. */
  title?: string;
  description?: string;
  /** The schema.org page type; an ordinary page is a "WebPage". */
  type?: string | string[];
  /** The way to this page from the home page. The home page has none. */
  trail?: Crumb[];
  about?: unknown;
  mainEntity?: unknown;
  mentions?: unknown;
  /** The picture that best represents the page. */
  picture?: Picture;
  /** Pictures shown on this page only. */
  pictures?: Picture[];
  /** Use the full description of Didem Üngör Dörtkol; see `personNode`. */
  fullPerson?: boolean;
  /** Further nodes that belong to this page. */
  nodes?: Node[];
  /** Further properties of the page node itself. */
  pageFields?: Node;
  /** Leave out the nodes the page does not show; see `siteNodes`. */
  slim?: boolean;
};

/** Everything a search engine is told on one page, as a single graph. `content` is what getContent() returned. */
export function pageGraph(
  content: Content,
  { path, title, description, type, trail = [], about, mainEntity, mentions, picture, pictures = [], fullPerson = false, nodes = [], pageFields = {}, slim = false }: PageInput,
): Node {
  const page: Node = {
    "@type": type ?? "WebPage",
    "@id": ids.page(path),
    url: absoluteUrl(path),
    name: title ? `${title} | ${site.name}` : defaultTitle,
    ...(description ? { description } : {}),
    inLanguage: language,
    isPartOf: ref(ids.website),
    ...(about ? { about } : {}),
    ...(mainEntity ? { mainEntity } : {}),
    ...(mentions ? { mentions } : {}),
    ...(picture ? { primaryImageOfPage: ref(ids.picture(picture)) } : {}),
    ...(trail.length > 0 ? { breadcrumb: ref(ids.breadcrumb(path)) } : {}),
    ...pageFields,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      page,
      ...(trail.length > 0 ? [breadcrumbNode(path, trail)] : []),
      ...nodes,
      ...siteNodes(content, fullPerson, slim),
      ...pictures.map(pictureNode),
    ],
  };
}

/** References for a page's `about` and `mainEntity`. */
export const entity = {
  practice: ref(ids.practice),
  person: ref(ids.person),
  approach: ref(ids.approach),
  blog: ref(ids.blog),
  services: serviceKinds.map((service) => ref(ids.service(service.slug))),
};

/** The questions and answers shown on the home page. */
export function faqQuestions(content: Content): Node[] {
  return content.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  }));
}

/** A titled list that a page shows, such as the topics or the steps of the process. */
export function listNode(name: string, items: readonly { title: string; text: string }[], { ordered = false } = {}): Node {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    ...(ordered ? { itemListOrder: "https://schema.org/ItemListOrderAscending" } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      description: item.text,
    })),
  };
}

type PostFacts = { slug: string; title: string; excerpt: string; published_at: string; updated_at: string; category?: string | null };

/** A post's cover picture in the three shapes Google asks for, widest first; see lib/post-cover.tsx. */
function coverNodes(post: Pick<PostFacts, "slug" | "title">): Node[] {
  return (Object.keys(coverShapes) as CoverShape[]).map((shape) => {
    const url = absoluteUrl(coverPath(post.slug, shape));
    return {
      "@type": "ImageObject",
      "@id": url,
      name: coverName(post),
      url,
      contentUrl: url,
      ...coverShapes[shape],
      caption: post.title,
      encodingFormat: "image/png",
      ...pictureRights,
    };
  });
}

/*
 * Where a post first appeared, as its closing line names and links it:
 * "İlk yayımlandığı yer: [Milliyet](https://...)" or
 * "Yayımlandığı yerlerden biri: [Star](https://...)".
 */
const sourceLine = /(?:İlk yayımlandığı yer|Yayımlandığı yerlerden biri):\s*\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

function sourceNodes(markdown: string): Node[] {
  return [...markdown.matchAll(sourceLine)].map(([, outlet, url]) => ({
    "@type": "CreativeWork",
    url,
    publisher: { "@type": "Organization", name: outlet.trim() },
  }));
}

/** The blog as a whole. `posts` lists what the page shows; a post page passes none. */
export function blogNode(posts: PostFacts[] = []): Node {
  return {
    "@type": "Blog",
    "@id": ids.blog,
    name: `${site.name} Blog`,
    description: "Psikoloji ve terapi süreci üzerine yazılar.",
    url: absoluteUrl("/blog"),
    inLanguage: language,
    author: ref(ids.person),
    publisher: ref(ids.practice),
    ...(posts.length > 0
      ? {
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            "@id": ids.article(`/blog/${post.slug}`),
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.published_at,
            dateModified: post.updated_at,
            image: absoluteUrl(coverPath(post.slug, "16x9")),
            author: ref(ids.person),
          })),
        }
      : {}),
  };
}

/** The posts a blog page lists, in the order it shows them: the whole blog, or one category. */
export function postListNode(posts: Pick<PostFacts, "slug" | "title">[], { path = "/blog", name = "Blog yazıları" } = {}): Node {
  return {
    "@type": "ItemList",
    "@id": ids.posts(path),
    name,
    numberOfItems: posts.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/blog/${post.slug}`),
      name: post.title,
      item: absoluteUrl(`/blog/${post.slug}`),
    })),
  };
}

type CollectionInput = {
  path: string;
  title: string;
  description: string;
  trail: Crumb[];
  posts: Pick<PostFacts, "slug" | "title">[];
  listName: string;
  about: unknown;
  /** Other collection pages this page links to, such as the category list on /blog. */
  related?: { name: string; path: string }[];
};

/** The blog index or a category page: a CollectionPage whose main entity is the visible post list. */
export function collectionGraph(content: Content, { path, title, description, trail, posts, listName, about, related = [] }: CollectionInput): Node {
  const list = posts.length > 0 ? postListNode(posts, { path, name: listName }) : undefined;
  return pageGraph(content, {
    path,
    title,
    description,
    type: "CollectionPage",
    trail,
    about,
    ...(list ? { mainEntity: ref(list["@id"] as string) } : {}),
    slim: true,
    pageFields: {
      author: ref(ids.person),
      publisher: ref(ids.practice),
      ...(related.length > 0 ? { relatedLink: related.map((item) => absoluteUrl(item.path)) } : {}),
    },
    nodes: [blogNode(), ...(list ? [list] : [])],
  });
}

/** The address of a category's page. */
export const categoryPath = (category: Pick<Category, "slug">) => `/blog/kategori/${category.slug}`;

/** Category pages the blog index links to, in the order the page shows them. */
export function categoryLinks(): { name: string; path: string }[] {
  return categories.map((category) => ({ name: category.name, path: categoryPath(category) }));
}

/** The questions a post answers in its "Sık Sorulan Sorular" section, as a FAQPage; none when it has no such section. */
function faqNode(path: string, markdown: string): Node | undefined {
  const items = faqFromMarkdown(markdown);
  if (items.length === 0) return undefined;
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#sss`,
    url: absoluteUrl(path),
    name: "Sık Sorulan Sorular",
    inLanguage: language,
    isPartOf: ref(ids.website),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/**
 * One video. There is no `contentUrl`: it must be the address of the video
 * file itself, and YouTube offers none; `embedUrl` is the player's address.
 */
function videoNode(video: Video): Node {
  return {
    "@type": "VideoObject",
    "@id": `${videoPage(video)}#video`,
    name: video.name,
    description: video.description,
    thumbnailUrl: videoThumbnail(video),
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: videoEmbed(video),
    inLanguage: language,
    actor: ref(ids.person),
    publisher: { "@type": "Organization", name: video.channel },
  };
}

type WatchPageInput = { path: string; title: string; description: string; trail: Crumb[]; video: Video };

/** A page about one video: that video is its main entity and the only one it describes. */
export function watchPageGraph(content: Content, { video, ...page }: WatchPageInput): Node {
  const film = videoNode(video);
  return pageGraph(content, { ...page, slim: true, mainEntity: ref(film["@id"] as string), nodes: [film] });
}

/** The videos listed on /video, in the order the page shows them. */
export function videoListNode(items: Video[]): Node {
  return {
    "@type": "ItemList",
    "@id": ids.videos,
    name: "Videolar",
    numberOfItems: items.length,
    itemListElement: items.map((video, index) => {
      const href = video.watchPath ? absoluteUrl(video.watchPath) : videoPage(video);
      return {
        "@type": "ListItem",
        position: index + 1,
        url: href,
        name: video.name,
        item: href,
      };
    }),
  };
}

/** The videos index: a CollectionPage whose main entity is the visible list. */
export function videosGraph(content: Content, items: Video[]): Node {
  const list = videoListNode(items);
  return pageGraph(content, {
    path: "/video",
    title: "Videolar",
    description: "Didem Üngör Dörtkol’un televizyon programlarında yer aldığı kayıtlar.",
    type: "CollectionPage",
    trail: [{ name: "Videolar", path: "/video" }],
    about: entity.person,
    mainEntity: ref(list["@id"] as string),
    slim: true,
    nodes: [list, ...items.map(videoNode)],
  });
}

function definedTermNode(term: GlossaryTerm): Node {
  return {
    "@type": "DefinedTerm",
    "@id": ids.term(term.slug),
    name: term.name,
    description: term.definition,
    url: ids.term(term.slug),
    inDefinedTermSet: ref(ids.glossary),
  };
}

/** The psychology glossary: a DefinedTermSet whose terms are the definitions the page shows. */
export function glossaryGraph(content: Content, terms: GlossaryTerm[]): Node {
  const path = "/sozluk";
  const termNodes = terms.map(definedTermNode);
  const set: Node = {
    "@type": "DefinedTermSet",
    "@id": ids.glossary,
    name: "Psikoloji sözlüğü",
    description: "Sitedeki yazılarda geçen psikoloji kavramlarının kısa tanımları.",
    url: absoluteUrl(path),
    inLanguage: language,
    hasDefinedTerm: termNodes.map((node) => ref(node["@id"] as string)),
  };
  const list: Node = {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#terimler`,
    name: "Sözlük maddeleri",
    numberOfItems: terms.length,
    itemListElement: terms.map((term, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: term.name,
      url: ids.term(term.slug),
      item: ids.term(term.slug),
    })),
  };

  return pageGraph(content, {
    path,
    title: "Psikoloji Sözlüğü",
    description: "Sitedeki yazılarda geçen psikoloji kavramlarının kısa tanımları. Genel bilgilendirme içindir; tanı koymaz.",
    type: ["CollectionPage", "LearningResource"],
    trail: [{ name: "Psikoloji Sözlüğü", path }],
    about: entity.person,
    mainEntity: ref(ids.glossary),
    slim: true,
    pageFields: {
      author: ref(ids.person),
      publisher: ref(ids.practice),
      learningResourceType: "Sözlük",
      educationalUse: "bilgilendirme",
    },
    nodes: [set, list, ...termNodes],
  });
}

type RelatedPost = { slug: string; title: string };

function aboutNodes(post: PostFacts, category: Category): Node[] {
  const about: Node[] = [
    { "@type": "Thing", name: category.name, url: absoluteUrl(categoryPath(category)) },
    { "@type": "Thing", name: post.title },
  ];
  for (const name of conditionsInTitle(post.title)) {
    about.push({ "@type": "MedicalCondition", name });
  }
  return about;
}

function mentionNodes(markdown: string, path: string): Node[] {
  return internalPostLinks(markdown, path).map((link) => ({
    "@type": "BlogPosting",
    url: link.href,
    headline: link.text,
  }));
}

function citationNodes(markdown: string): Node[] {
  return externalCitations(markdown).map((link) => ({
    "@type": "WebPage",
    url: link.href,
    name: link.text,
  }));
}

function keywordList(post: PostFacts, category: Category, markdown: string): string[] {
  const words = [category.name, post.title, ...conditionsInTitle(post.title), ...postHeadings(markdown)];
  return [...new Set(words.map((word) => word.trim()).filter(Boolean))];
}

function relatedUrls(path: string, markdown: string, related: RelatedPost[]): string[] {
  const urls = [
    ...related.map((item) => absoluteUrl(`/blog/${item.slug}`)),
    ...internalPostLinks(markdown, path).map((link) => link.href),
  ];
  return [...new Set(urls)];
}

/** Online sessions, only on a post whose own text says she holds them. */
function onlineServiceNode(path: string, sentence: string): Node {
  return {
    "@type": "Service",
    "@id": ids.online(path),
    name: /görüşme/i.test(sentence) ? "Online görüşme" : "Online terapi",
    description: sentence,
    url: absoluteUrl(path),
    provider: ref(ids.person),
    availableChannel: {
      "@type": "ServiceChannel",
      name: /görüşme/i.test(sentence) ? "Online görüşme" : "Online terapi",
    },
  };
}

/** One blog post: the page, its place in the blog and the article itself. */
export function postGraph(content: Content, post: PostFacts & { content: string }, related: RelatedPost[] = []): Node {
  const path = `/blog/${post.slug}`;
  const covers = coverNodes(post);
  const sources = sourceNodes(post.content);
  const films = videosIn(post.content).map(videoNode);
  const faq = faqNode(path, post.content);
  // A date, as schema.org asks for lastReviewed.
  const reviewed = (post.updated_at || post.published_at).slice(0, 10);
  const category = postCategory(post);
  const about = aboutNodes(post, category);
  const mentions = mentionNodes(post.content, path);
  const citations = citationNodes(post.content);
  const keywords = keywordList(post, category, post.content);
  const abstract = postAbstract(post.content);
  const relatedLink = relatedUrls(path, post.content, related);
  const online = onlineSessionSentence(post.content);
  const onlineService = online ? onlineServiceNode(path, online) : undefined;
  const articleMentions = [...mentions, ...(onlineService ? [ref(onlineService["@id"] as string)] : [])];

  return pageGraph(content, {
    path,
    title: post.title,
    description: postDescription(post),
    type: ["WebPage", "MedicalWebPage"],
    slim: true,
    about,
    ...(articleMentions.length > 0 ? { mentions: articleMentions } : {}),
    pageFields: {
      author: ref(ids.person),
      publisher: ref(ids.practice),
      reviewedBy: ref(ids.person),
      lastReviewed: reviewed,
      medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
      // The title and the opening paragraph of the post; see app/(site)/blog/[slug]/page.tsx.
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".prose-site > p:first-of-type"] },
      ...(faq ? { hasPart: ref(faq["@id"] as string) } : {}),
      ...(relatedLink.length > 0 ? { relatedLink } : {}),
      ...(citations.length > 0 ? { citation: citations.map((item) => item.url) } : {}),
    },
    trail: [
      { name: "Blog", path: "/blog" },
      { name: category.name, path: categoryPath(category) },
      { name: post.title, path },
    ],
    mainEntity: ref(ids.article(path)),
    nodes: [
      ...covers,
      ...films,
      ...(faq ? [faq] : []),
      ...(onlineService ? [onlineService] : []),
      {
        "@type": ["BlogPosting", "LearningResource"],
        "@id": ids.article(path),
        headline: post.title,
        learningResourceType: "Blog yazısı",
        educationalUse: "bilgilendirme",
        teaches: category.name,
        ...(postDescription(post) ? { description: postDescription(post) } : {}),
        ...(abstract ? { abstract } : {}),
        url: absoluteUrl(path),
        datePublished: post.published_at,
        dateModified: post.updated_at,
        image: covers.map((cover) => ref(cover["@id"] as string)),
        thumbnailUrl: absoluteUrl(coverPath(post.slug, "1x1")),
        inLanguage: language,
        articleSection: category.name,
        wordCount: post.content.split(/\s+/).filter(Boolean).length,
        timeRequired: timeRequired(post.content),
        mainEntityOfPage: ref(ids.page(path)),
        isPartOf: ref(ids.blog),
        author: ref(ids.person),
        publisher: ref(ids.practice),
        copyrightHolder: ref(ids.person),
        copyrightYear: new Date(post.published_at).getFullYear(),
        isAccessibleForFree: true,
        about,
        ...(keywords.length > 0 ? { keywords } : {}),
        ...(articleMentions.length > 0 ? { mentions: articleMentions } : {}),
        ...(citations.length > 0 ? { citation: citations } : {}),
        ...(sources.length > 0 ? { isBasedOn: sources } : {}),
        ...(films.length > 0 ? { video: films.map((film) => ref(film["@id"] as string)) } : {}),
      },
      blogNode(),
    ],
  });
}
