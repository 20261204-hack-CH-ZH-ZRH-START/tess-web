import assert from "node:assert/strict";
import test from "node:test";
import { SplineChart } from "./SplineChart";

test("SplineChart exports a function component", () => {
  assert.equal(typeof SplineChart, "function");
});
