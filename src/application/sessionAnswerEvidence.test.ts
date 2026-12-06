import assert from "node:assert/strict";
import test from "node:test";
import { bindAnswerEvidence } from "./sessionAnswerEvidence";

const firstPage = { id: "first", status: "confirmed", text: "DT dose", confirmedAt: "v1" };
const secondPage = { id: "second", status: "confirmed", text: "Polio\nBatch A", confirmedAt: "v2" };

test("page evidence is bound to the confirmed scan version used for the answer", () => {
  const result = bindAnswerEvidence(
    [{ kind: "booklet", page: 2, excerpt: "Polio\nBatch A" }],
    [{ ...firstPage, id: "draft", status: "review" }, firstPage, secondPage],
  );
  assert.deepEqual(result, [{
    kind: "booklet", page: 2, excerpt: "Polio\nBatch A",
    citationNumber: 1, scanId: "second", confirmedAt: "v2",
  }]);
});

test("rejects wrong-page excerpts and preserves the citation numbers of accepted sources", () => {
  const result = bindAnswerEvidence([
    { kind: "booklet", page: 3, excerpt: "DT" },
    { kind: "booklet", page: 1, excerpt: "Polio" },
    { kind: "booklet", page: 2, excerpt: "Batch A" },
  ], [firstPage, secondPage]);
  assert.deepEqual(result, [{
    kind: "booklet", page: 2, excerpt: "Batch A",
    citationNumber: 3, scanId: "second", confirmedAt: "v2",
  }]);
});
