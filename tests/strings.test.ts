import test from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase, truncate } from "../src/strings.ts";

test("slugify normalises punctuation", () => {
  assert.equal(slugify("Hello, World"), "hello-world");
});

test("titleCase capitalises words", () => {
  assert.equal(titleCase("hello world"), "Hello World");
});

test("truncate adds an ellipsis", () => {
  assert.equal(truncate("abcdef", 4), "abc…");
});
