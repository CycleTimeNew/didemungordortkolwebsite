import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildContent, contentDefaults } from "../lib/content-schema";
import {
  conditionsInTitle,
  externalCitations,
  onlineSessionSentence,
  statesOnlineSessions,
} from "../lib/post-jsonld";
import { serializeJsonLd } from "../lib/serialize-json-ld";
import { glossaryTerms } from "../lib/glossary";
import { collectionGraph, entity, glossaryGraph, pageGraph, postGraph, videosGraph } from "../lib/structured-data";
import { videos } from "../lib/videos";
import {
  abroadPost,
  austriaPost,
  barePost,
  depressionPost,
  onlineExplainerPost,
  related,
  selfWorthPost,
} from "./fixtures/posts";

const content = buildContent(contentDefaults, null);

type Node = Record<string, unknown>;

function graphOf(data: Node): Node[] {
  return data["@graph"] as Node[];
}

function nodeOf(data: Node, type: string): Node | undefined {
  return graphOf(data).find((node) => {
    const value = node["@type"];
    return value === type || (Array.isArray(value) && value.includes(type));
  });
}

function typesOf(data: Node): string[] {
  return graphOf(data).flatMap((node) => {
    const value = node["@type"];
    return Array.isArray(value) ? value : [String(value)];
  });
}

function idsOf(data: Node): string[] {
  return graphOf(data)
    .map((node) => node["@id"])
    .filter((id): id is string => typeof id === "string");
}

describe("post JSON-LD", () => {
  it("adds citations, topics, related links, reading time and abstract from the post", () => {
    const data = postGraph(content, austriaPost, related);
    const article = nodeOf(data, "BlogPosting")!;
    const page = nodeOf(data, "MedicalWebPage")!;

    assert.equal(article.headline, austriaPost.title);
    assert.ok(typeof article.abstract === "string" && String(article.abstract).includes("Avusturya"));
    assert.match(String(article.timeRequired), /^PT\d+M$/);
    assert.ok(Array.isArray(article.citation) && (article.citation as Node[]).some((item) => String(item.url).includes("gesundheit.gv.at")));
    assert.ok(Array.isArray(article.about));
    assert.ok((article.keywords as string[]).includes("Kaygı ve Stres"));
    assert.ok(Array.isArray(page.relatedLink) && (page.relatedLink as string[]).some((url) => url.includes("/blog/psikolog-ile-psikiyatrist-arasindaki-fark-nedir")));
    assert.ok((page.relatedLink as string[]).some((url) => url.includes("/blog/mevsimsel-depresyon")));
    assert.equal(article.relatedLink, undefined);
  });

  it("keeps FAQPage when the post has a FAQ section", () => {
    const data = postGraph(content, selfWorthPost, related);
    assert.ok(nodeOf(data, "FAQPage"));
    assert.equal((nodeOf(data, "FAQPage")!.mainEntity as unknown[]).length, 2);
    assert.ok(nodeOf(data, "MedicalWebPage")!.hasPart);
  });

  it("omits FAQ, citation and relatedLink when the post has none of them", () => {
    const data = postGraph(content, barePost, []);
    const article = nodeOf(data, "BlogPosting")!;
    const page = nodeOf(data, "MedicalWebPage")!;
    assert.equal(nodeOf(data, "FAQPage"), undefined);
    assert.equal(page.hasPart, undefined);
    assert.equal(article.citation, undefined);
    assert.equal(page.citation, undefined);
    assert.equal(page.relatedLink, undefined);
    assert.equal(article.description, undefined);
    JSON.parse(serializeJsonLd(data));
  });

  it("marks a medical condition only when the title is clearly about it", () => {
    const depression = postGraph(content, depressionPost, related);
    const about = nodeOf(depression, "BlogPosting")!.about as Node[];
    assert.ok(about.some((item) => item["@type"] === "MedicalCondition" && item.name === "Depresyon"));

    const worth = postGraph(content, selfWorthPost, related);
    const worthAbout = nodeOf(worth, "BlogPosting")!.about as Node[];
    assert.equal(
      worthAbout.some((item) => item["@type"] === "MedicalCondition"),
      false,
    );
    assert.deepEqual(conditionsInTitle("Anksiyete Almanca, Hollandaca ve İngilizce Ne Demek?"), []);
    assert.deepEqual(conditionsInTitle("Öz Değer Nedir?"), []);
  });

  it("adds an online service only when the post says she holds online sessions", () => {
    const withOffer = postGraph(content, austriaPost, related);
    const service = nodeOf(withOffer, "Service")!;
    assert.equal(service.name, "Online görüşme");
    assert.match(String(service.description), /online görüşme yapıyorum/);
    assert.equal(service["@id"], "https://klinikpsikologdidemungor.com/blog/avusturyada-psikolojik-destek-ve-turkce-terapi#online-gorusme");

    const abroad = postGraph(content, abroadPost, related);
    assert.ok(nodeOf(abroad, "Service"));

    const explainer = postGraph(content, onlineExplainerPost, related);
    assert.equal(nodeOf(explainer, "Service"), undefined);
    assert.equal(statesOnlineSessions(onlineExplainerPost.content), false);
    assert.equal(statesOnlineSessions(selfWorthPost.content), false);
    assert.ok(onlineSessionSentence(austriaPost.content));
  });

  it("does not put online sessions on the shared clinic or person nodes", () => {
    const data = postGraph(content, austriaPost, related);
    const practice = nodeOf(data, "MedicalBusiness")!;
    const person = nodeOf(data, "Person")!;
    const blob = JSON.stringify({ practice, person });
    assert.equal(/online/i.test(blob), false);

    const home = pageGraph(content, { path: "/", about: entity.practice });
    assert.equal(/online görüşme/i.test(JSON.stringify(home)), false);
    assert.equal(typesOf(home).includes("Service"), true);
    assert.equal(
      graphOf(home)
        .filter((node) => node["@type"] === "Service")
        .some((node) => /online/i.test(JSON.stringify(node))),
      false,
    );
  });

  it("keeps existing @id values stable and avoids duplicate ids", () => {
    const data = postGraph(content, austriaPost, related);
    const ids = idsOf(data);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/blog/avusturyada-psikolojik-destek-ve-turkce-terapi#webpage"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/blog/avusturyada-psikolojik-destek-ve-turkce-terapi#article"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/blog/avusturyada-psikolojik-destek-ve-turkce-terapi#breadcrumb"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/#website"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/#klinik"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/#didem-ungor-dortkol"));
    assert.ok(ids.includes("https://klinikpsikologdidemungor.com/blog#blog"));
  });

  it("escapes < in JSON-LD so a title cannot close the script tag", () => {
    const data = postGraph(content, { ...barePost, title: "Dikkat <script> ve özdeğer" }, []);
    const payload = serializeJsonLd(data);
    assert.equal(payload.includes("<"), false);
    assert.ok(payload.includes("\\u003c"));
    assert.equal(JSON.parse(payload)["@graph"][0].name.includes("<script>"), true);
  });

  it("still lists Google article fields used for rich results", () => {
    const article = nodeOf(postGraph(content, selfWorthPost, related), "BlogPosting")!;
    for (const key of ["headline", "image", "datePublished", "dateModified", "author"]) {
      assert.ok(article[key], key);
    }
    assert.equal((article.image as unknown[]).length, 3);
    assert.ok(Array.isArray(article["@type"]) && (article["@type"] as string[]).includes("LearningResource"));
    assert.equal(article.learningResourceType, "Blog yazısı");
  });

  it("never uses the title Uzman in JSON-LD", () => {
    const pages = [
      pageGraph(content, { path: "/", about: entity.practice, fullPerson: true }),
      postGraph(content, selfWorthPost, related),
      glossaryGraph(content, glossaryTerms),
      videosGraph(content, videos),
    ];
    for (const data of pages) {
      assert.equal(/Uzman/.test(JSON.stringify(data)), false);
    }
    assert.equal(nodeOf(pages[0], "Person")!.jobTitle, "Klinik Psikolog");
    assert.ok((nodeOf(pages[0], "MedicalClinic")!["@type"] as string[]).includes("MedicalBusiness"));
  });
});

describe("glossary and videos JSON-LD", () => {
  it("marks each visible glossary definition as a DefinedTerm", () => {
    const data = glossaryGraph(content, glossaryTerms);
    const set = nodeOf(data, "DefinedTermSet")!;
    const terms = graphOf(data).filter((node) => node["@type"] === "DefinedTerm");
    assert.equal(terms.length, glossaryTerms.length);
    assert.equal((set.hasDefinedTerm as unknown[]).length, glossaryTerms.length);
    assert.equal(terms[0].name, glossaryTerms[0].name);
    assert.equal(terms[0].description, glossaryTerms[0].definition);
    assert.ok(nodeOf(data, "LearningResource"));
    JSON.parse(serializeJsonLd(data));
  });

  it("lists both videos on the videos index as VideoObjects", () => {
    const data = videosGraph(content, videos);
    const films = graphOf(data).filter((node) => node["@type"] === "VideoObject");
    assert.equal(films.length, 2);
    assert.equal(nodeOf(data, "CollectionPage")!.mainEntity && (nodeOf(data, "ItemList")!.numberOfItems as number), 2);
    JSON.parse(serializeJsonLd(data));
  });
});

describe("blog collection JSON-LD", () => {
  const posts = [
    { slug: austriaPost.slug, title: austriaPost.title },
    { slug: selfWorthPost.slug, title: selfWorthPost.title },
  ];

  it("builds a CollectionPage with a graph ItemList on the blog index", () => {
    const data = collectionGraph(content, {
      path: "/blog",
      title: "Blog",
      description: "Yazılar",
      trail: [{ name: "Blog", path: "/blog" }],
      posts,
      listName: "Blog yazıları",
      about: entity.blog,
      related: [{ name: "Kaygı ve Stres", path: "/blog/kategori/kaygi-ve-stres" }],
    });
    const page = nodeOf(data, "CollectionPage")!;
    const list = nodeOf(data, "ItemList")!;
    assert.deepEqual(page.mainEntity, { "@id": "https://klinikpsikologdidemungor.com/blog#yazilar" });
    assert.equal(list.numberOfItems, 2);
    assert.equal((list.itemListElement as Node[])[0].position, 1);
    assert.equal((list.itemListElement as Node[])[0].url, "https://klinikpsikologdidemungor.com/blog/avusturyada-psikolojik-destek-ve-turkce-terapi");
    assert.ok(Array.isArray(page.relatedLink));
  });

  it("omits the ItemList when a category has no posts", () => {
    const data = collectionGraph(content, {
      path: "/blog/kategori/kaygi-ve-stres",
      title: "Kaygı ve Stres | Blog",
      description: "Kaygı yazıları",
      trail: [
        { name: "Blog", path: "/blog" },
        { name: "Kaygı ve Stres", path: "/blog/kategori/kaygi-ve-stres" },
      ],
      posts: [],
      listName: "Kaygı ve Stres yazıları",
      about: { "@type": "Thing", name: "Kaygı ve Stres" },
    });
    assert.equal(nodeOf(data, "ItemList"), undefined);
    assert.equal(nodeOf(data, "CollectionPage")!.mainEntity, undefined);
    JSON.parse(serializeJsonLd(data));
  });
});

describe("citation extraction", () => {
  it("reads external links and ignores internal ones", () => {
    const citations = externalCitations(austriaPost.content);
    assert.equal(citations.length, 1);
    assert.equal(citations[0].href, "https://www.gesundheit.gv.at/service/beratungsstellen/gesund-leben/psyche-seele/hilfe-psyche.html");
    assert.deepEqual(externalCitations(selfWorthPost.content), []);
  });
});
