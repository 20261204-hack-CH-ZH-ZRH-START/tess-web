import assert from "node:assert/strict";
import test from "node:test";
import { GlassButton } from "./GlassButton";

test("GlassButton exports a function component", () => {
  assert.equal(typeof GlassButton, "function");
});
