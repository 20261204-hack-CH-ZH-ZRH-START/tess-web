import assert from "node:assert/strict";
import test from "node:test";
import { TopUtilityBar } from "./TopUtilityBar";

test("TopUtilityBar exports a function component", () => {
  assert.equal(typeof TopUtilityBar, "function");
});
