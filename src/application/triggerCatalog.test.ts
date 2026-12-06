import assert from "node:assert/strict";
import test from "node:test";
import { isCounterCommand } from "./triggerCatalog";

test("a natural question prefixed by a canton or vaccine uses consultation guidance", () => {
  assert.equal(isCounterCommand("$VD can I get shingles vaccine at 65?"), false);
  assert.equal(isCounterCommand("$zoster $VD what changes after one dose?"), false);
  assert.equal(isCounterCommand("Is /wipe an option?"), false);
  assert.equal(isCounterCommand("/wipe my records?"), false);
});

test("explicit counter tools and sample voice encounters retain their command behavior", () => {
  assert.equal(isCounterCommand("@B2 $NE /calc Evaluate the example visit"), true);
  assert.equal(isCounterCommand("/patient"), true);
  assert.equal(isCounterCommand("$VD"), true);
  assert.equal(isCounterCommand("/wipe"), true);
});
