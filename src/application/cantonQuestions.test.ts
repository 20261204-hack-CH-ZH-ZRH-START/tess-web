import assert from "node:assert/strict";
import test from "node:test";
import { getAllCantons } from "@/domain/t01Repository";
import { isOfficialEvidenceUrl, MUNICIPALITY_DIRECTORY } from "@/domain/vaccineAnswerSources";
import { cantonContextAnswer } from "./answerEvidence";
import { hasSelectionClause, standaloneCantonIntent } from "./cantonQuestions";

test("patient questions about the current selector match in all five languages", () => {
  for (const prompt of [
    "which canton im now", "/canton which canton im now", "What’s my current canton?",
    "What canton do I have selected?", "Which canton did I select again?", "Is Vaud selected?",
    "Which canton am I currently in?", "What is my canton set to?", "Which canton are we using?",
    "Dans quel canton suis-je ?", "In welchem Kanton bin ich gerade?", "In quale cantone mi trovo?",
    "¿En qué cantón estoy ahora?",
  ]) assert.equal(standaloneCantonIntent(prompt), "selected_canton", prompt);
  for (const { code, name } of getAllCantons()) {
    assert.deepEqual(cantonContextAnswer("selected_canton", code, "en"), {
      text: `The selected canton is ${name} (${code}).`, evidence: [], workspaceOnly: true,
    });
  }
  for (const empty of [null, undefined]) {
    const answer = cantonContextAnswer("selected_canton", empty, "fr");
    assert.match(answer.text, /Aucun canton sélectionné/);
    assert.deepEqual(answer.evidence, []);
  }
});

test("selector instructions, device location and a named municipality have distinct answers", () => {
  for (const prompt of [
    "How do I change my canton?", "Comment changer de canton ?", "Wie ändere ich meinen Kanton?",
    "Come posso cambiare il cantone?", "¿Cómo cambio mi cantón?",
  ]) assert.equal(standaloneCantonIntent(prompt), "change_canton", prompt);
  for (const prompt of [
    "What's my physical location?", "Which canton am I physically in according to my phone’s GPS?",
    "Am I in Vaud?", "Wo bin ich gerade?", "Où suis-je ?", "Dove mi trovo?", "¿Dónde estoy?",
  ]) assert.equal(standaloneCantonIntent(prompt), "device_location", prompt);
  for (const prompt of [
    "Which canton is Lausanne in?", "In welchem Kanton liegt Lausanne?", "Dans quel canton se trouve Lausanne ?",
    "In quale cantone si trova Losanna?", "¿En qué cantón está Lausana?",
  ]) assert.equal(standaloneCantonIntent(prompt), "municipality_lookup", prompt);
  const lookup = cantonContextAnswer("municipality_lookup", "ZH", "en");
  assert.doesNotMatch(lookup.text, /Zürich|ZH/);
  assert.deepEqual(lookup.evidence, [MUNICIPALITY_DIRECTORY]);
  assert.ok(isOfficialEvidenceUrl(MUNICIPALITY_DIRECTORY.id, MUNICIPALITY_DIRECTORY.url));
  assert.equal(isOfficialEvidenceUrl(MUNICIPALITY_DIRECTORY.id, MUNICIPALITY_DIRECTORY.url + "?town=Lausanne"), false);
});

test("medical, documentary and comparison questions retain their own evidence path", () => {
  for (const prompt of [
    "Which canton allows a first shingles dose?", "Is my canton eligible?", "Which canton did I mention?",
    "Which canton is written in my booklet?", "What if I change to Vaud?", "Which canton covers this vaccine?",
    "Which cantons should I compare?", "The canton is selected. What is written on page 2?",
    "Which canton is selected, and can I have the first shingles dose?",
  ]) assert.equal(standaloneCantonIntent(prompt), undefined, prompt);
  assert.equal(hasSelectionClause("Which canton is selected, and can a pharmacy here give the first shingles dose?"), true);
  assert.equal(hasSelectionClause("How do shingles rules differ in Vaud and Zürich?"), false);
});
