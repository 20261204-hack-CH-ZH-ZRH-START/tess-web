import assert from "node:assert/strict";
import test from "node:test";
import type { CantonCode } from "@/domain/types";
import { selectAnswerSources } from "./vaccinationAnswerContext";

function ids(question: string, history: string[] = [], selected?: CantonCode | null, pages: string[] = []) {
  return selectAnswerSources(question, history, selected, pages).map(({ id }) => id);
}

const age = "65 years old, am I allowed to take the schingels vaccine?";
const federal = "ch-foph-shingles";
const zurich = "zh-pharmacy-vaccination";
const vaud = "vd-pharmacy-vaccination";

test("an explicit new canton takes precedence and comparison questions can use both authorities", () => {
  const moved = ids("What if I move to Waadt?", [age], "ZH");
  assert.ok(moved.includes(vaud));
  assert.ok(!moved.includes(zurich));
  const compared = ids("How do ZH and Vaud compare for shingles?", [], null);
  assert.ok(compared.includes(zurich) && compared.includes(vaud));
  assert.ok(!compared.includes("ne-pharmacy-vaccination"));
  assert.ok(ids("Puis-je recevoir le vaccin contre le zona à Zurich ?").includes(zurich));
  assert.ok(ids("Gürtelroseimpfung in Zuerich").includes(zurich));
  assert.ok(ids("Fuoco di Sant’Antonio a Zurigo").includes(zurich));
});

test("the current selector overrides old location and an explicit nationwide choice clears it", () => {
  const history = [age, "I live in Vaud."];
  assert.ok(ids("Can my pharmacist give it?", history).includes(vaud));
  const changed = ids("Can my pharmacist give it?", history, "ZH");
  assert.ok(changed.includes(zurich) && !changed.includes(vaud));
  const nationwide = ids("Is it recommended?", history, null);
  assert.ok(nationwide.includes(federal));
  assert.ok(!nationwide.includes(vaud));
  assert.ok(!ids("What about Geneva?", history, "VD").includes(vaud));
});

test("booklet text and lowercase words never assign a patient's canton", () => {
  const lower = ids("Can it be administered? Je ne sais pas.", [age], undefined, ["Vaud; Neuchâtel; Zürich"]);
  assert.ok(lower.includes(federal));
  assert.ok(!lower.some((id) => id.endsWith("pharmacy-vaccination")));
  assert.ok(ids("What about NE?", [age]).includes("ne-pharmacy-vaccination"));
});

test("all-caps prose does not silently assign Bern or Appenzell and suppress the selected canton", () => {
  assert.ok(ids("CAN I BE VACCINATED FOR SHINGLES?", [], "ZH").includes(zurich));
  assert.ok(ids("CAN AI HELP WITH MY SHINGLES QUESTION?", [], "VD").includes(vaud));
  assert.ok(ids("I WANT TO BE VACCINATED FOR SHINGLES.", [], "ZH").includes(zurich));
  assert.ok(ids("SHINGLES IN BE?", [], "ZH").includes("ch-pharmasuisse-zoster-pharmacies"));
  assert.ok(!ids("SHINGLES IN BE?", [], "ZH").includes(zurich));
});

test("a pharmacy question about Fribourg uses the Swiss comparison table without Zurich guidance", () => {
  const access = ids("Can my pharmacy give a shingles vaccine?", [], "FR");
  assert.ok(access.includes("ch-pharmasuisse-zoster-pharmacies"));
  assert.ok(!access.includes(zurich));
  assert.ok(ids("What about FR?", [age], "ZH").includes("ch-pharmasuisse-zoster-pharmacies"));
  assert.ok(ids(age, [], "FR").includes("ch-pharmasuisse-zoster-pharmacies"));
  assert.ok(!ids(age, [], null).includes("ch-pharmasuisse-zoster-pharmacies"));
  assert.ok(!ids("I am 65. Can I get the shingles vaccine?").includes("ch-pharmasuisse-zoster-pharmacies"));
});

test("an explicitly different vaccine supersedes shingles history or booklet evidence", () => {
  const history = [age];
  const pages = ["Shingrix dose 1"];
  for (const current of ["What about a flu shot?", "Et le tétanos ?", "Can I receive Boostrix?"]) {
    const allowed = ids(current, history, "ZH", pages);
    assert.ok(!allowed.includes(federal) && !allowed.includes(zurich));
    assert.ok(allowed.includes("ch-foph-vaccination-plan"));
  }
  assert.ok(!ids("Can I get the next dose?", [...history, "What about tetanus?"], "ZH", pages).includes(federal));
  assert.ok(ids("Can my pharmacist give the second dose?", [], "ZH", pages).includes(zurich));
});

test("the coverage source is available for payment questions and kept separate from age eligibility", () => {
  assert.ok(ids("What does insurance cover?", [age]).includes("ch-foph-vaccine-coverage"));
  assert.ok(!ids(age).includes("ch-foph-vaccine-coverage"));
});

test("current reviewed vaccines have their own disease sources when a user asks what the entries mean", () => {
  const pages = ["FSME-Immun 0.5 ml", "dT-IPV"];
  const tick = "ch-foph-tick-borne-encephalitis";
  const dtp = "ch-foph-diphtheria-tetanus-pertussis";
  const meanings = ids("What do the vaccine entries on this page mean?", [age], undefined, pages);
  assert.ok(meanings.includes(tick) && meanings.includes(dtp));
  assert.ok(!meanings.includes(federal));
  const components = ids("What does the dT-IPV entry cover?", [age], undefined, pages);
  assert.ok(components.includes(dtp));
  assert.ok(!components.includes("ch-foph-vaccine-coverage") && !components.includes(tick));
  assert.ok(ids("What does Boostrix contain?").includes(dtp));
  assert.ok(ids("What about TBE?", [age]).includes(tick));
  assert.ok(!ids("Which batch number is written on page 1?", [age], undefined, pages).includes(tick));
});
