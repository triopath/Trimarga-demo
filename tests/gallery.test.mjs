import test from "node:test";
import assert from "node:assert/strict";
import getCreatives from "../src/data/getCreatives.js";

const projects = [
  {
    title: "Studio",
    poster: "cover.jpg",
    video: "clip.mp4",
    gallery: [
      { kind: "poster", file: "print.jpg", categories: ["Branding"] },
      { kind: "social", file: "post.jpg", categories: ["Social Media"] },
      { kind: "website", file: "web.jpg" },
    ],
  },
];
test("The creative rail excludes website captures and separates video from stills", () => {
  const files = (mode) => getCreatives(projects, mode).map((item) => item.file);
  assert.deepEqual(files("All Work"), ["cover.jpg", "print.jpg", "post.jpg"]);
  assert.deepEqual(files("Video"), ["cover.jpg"]);
  assert.deepEqual(files("Branding"), ["print.jpg", "post.jpg"]);
  assert.deepEqual(files("Social Media"), ["post.jpg"]);
  assert.deepEqual(getCreatives([]), []);
});
