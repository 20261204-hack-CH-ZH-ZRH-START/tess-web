import assert from "node:assert/strict";
import test from "node:test";
import { RadialGauge } from "./RadialGauge";

test("RadialGauge exports a function component", () => {
  assert.equal(typeof RadialGauge, "function");
});
