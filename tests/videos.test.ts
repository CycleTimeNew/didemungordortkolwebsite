import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildContent, contentDefaults } from "../lib/content-schema";
import { postGraph, watchPageGraph } from "../lib/structured-data";
import { videoLength, videos } from "../lib/videos";
import { barePost } from "./fixtures/posts";

const content = buildContent(contentDefaults, null);

type Node = Record<string, unknown>;

const graphOf = (data: Node) => data["@graph"] as Node[];
const filmsOf = (data: Node) => graphOf(data).filter((node) => node["@type"] === "VideoObject");
const film = videos.find((video) => video.id === "A_SX1ROaz8U")!;

describe("video JSON-LD", () => {
  it("describes only its own video on a watch page, as the main entity", () => {
    const data = watchPageGraph(content, { path: film.watchPath!, title: "Video", description: "Açıklama", trail: [{ name: "Video", path: film.watchPath! }], video: film });
    const films = filmsOf(data);

    assert.equal(films.length, 1);
    assert.equal(films[0].embedUrl, "https://www.youtube-nocookie.com/embed/A_SX1ROaz8U");
    assert.equal(films[0].uploadDate, "2017-09-29T14:00:41Z");
    assert.equal(films[0].duration, "PT26M5S");
    assert.equal("contentUrl" in films[0], false);
    assert.deepEqual(graphOf(data)[0].mainEntity, { "@id": films[0]["@id"] });
  });

  it("keeps both videos of a post, without a contentUrl", () => {
    const links = videos.map((video) => `[${video.name}](https://www.youtube.com/watch?v=${video.id})`).join("\n\n");
    const films = filmsOf(postGraph(content, { ...barePost, content: links }));

    assert.deepEqual(films.map((node) => node.name), videos.map((video) => video.name));
    assert.ok(films.every((node) => node.embedUrl && !("contentUrl" in node)));
  });

  it("writes a video's length as minutes and seconds", () => {
    assert.deepEqual(videos.map(videoLength), ["1:59", "26:05"]);
  });

  it("gives every listed video its own watch page and never calls her Uzman", () => {
    assert.deepEqual(
      videos.map((video) => video.watchPath),
      ["/video/kanal-b-mevsimsel-depresyon", "/video/soz-istanbulda-mevsimsel-depresyon"],
    );
    assert.equal(videos.some((video) => /Uzman/.test(video.description)), false);
  });
});
