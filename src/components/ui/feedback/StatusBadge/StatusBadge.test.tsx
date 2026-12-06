import assert from "node:assert/strict";
import test from "node:test";
import { StatusBadge } from "./StatusBadge";

test("StatusBadge exports a function component", () => {
  assert.equal(typeof StatusBadge, "function");
});
