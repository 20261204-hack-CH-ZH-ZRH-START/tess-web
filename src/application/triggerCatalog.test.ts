import assert from "node:assert/strict";
import test from "node:test";
import { isCounterCommand } from "./triggerCatalog";
import { getSimulatedVoiceEncounter } from "./voiceSimulation";

test("a natural question prefixed by a canton or vaccine uses consultation guidance", () => {
  assert.equal(isCounterCommand("$VD can I get shingles vaccine at 65?"), false);
  assert.equal(isCounterCommand("$zoster $VD what changes after one dose?"), false);
  assert.equal(isCounterCommand("/canton which canton im now"), false);
  assert.equal(isCounterCommand("/canton can the pharmacy give me my first dose?"), false);
  assert.equal(isCounterCommand("$VD /canton $zoster what changes after one dose?"), false);
  assert.equal(isCounterCommand("Is /wipe an option?"), false);
  assert.equal(isCounterCommand("/wipe my records?"), false);
});

test("explicit counter tools and sample voice encounters retain their command behavior", () => {
  assert.equal(isCounterCommand("@B2 $NE /calc Evaluate the example visit"), true);
  assert.equal(isCounterCommand("/canton"), true);
  assert.equal(isCounterCommand("/canton $zoster $ZH $VD"), true);
  assert.equal(isCounterCommand("@B5 $VD /canton $meningococcal"), true);
  for (const locale of ["en", "de", "fr", "it", "es"] as const) {
    assert.equal(isCounterCommand(getSimulatedVoiceEncounter(locale).synthesizedPrompt), true, locale);
  }
  assert.equal(isCounterCommand("/patient"), true);
  assert.equal(isCounterCommand("$VD"), true);
  assert.equal(isCounterCommand("/wipe"), true);
});
