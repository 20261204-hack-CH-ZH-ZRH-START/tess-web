import assert from "node:assert/strict";
import test from "node:test";
import { Tooltip } from "./Tooltip";

test("Tooltip exports a valid React function component", () => {
  assert.equal(typeof Tooltip, "function");
});
