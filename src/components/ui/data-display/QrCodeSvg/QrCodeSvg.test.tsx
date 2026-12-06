import assert from "node:assert/strict";
import test from "node:test";
import { QrCodeSvg } from "./QrCodeSvg";

test("QrCodeSvg exports a function component", () => {
  assert.equal(typeof QrCodeSvg, "function");
});
