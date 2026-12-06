import assert from "node:assert/strict";
import test from "node:test";
import { GlassCard } from "./GlassCard";

test("GlassCard exports a function component", () => {
  assert.equal(typeof GlassCard, "function");
});
