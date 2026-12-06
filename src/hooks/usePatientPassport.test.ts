import assert from "node:assert/strict";
import test from "node:test";
import {
  type PassportEntryDraft,
  validPassportEntry,
} from "./usePatientPassport";

const entry: PassportEntryDraft = {
  kind: "vaccine",
  title: "Vaccination from a reviewed page",
  note: "",
  dateIso: "",
};

test("accepts a self-reported entry when the date is unknown", () => {
  assert.equal(validPassportEntry(entry), true);
  assert.equal(validPassportEntry({ ...entry, title: "  " }), false);
});

test("rejects invalid or future dates without silently adjusting the date", () => {
  for (const dateIso of ["2021-02-29", "2022-04-31", "2024", "9999-01-01"]) {
    assert.equal(validPassportEntry({ ...entry, dateIso }), false, dateIso);
  }
  assert.equal(validPassportEntry({ ...entry, dateIso: "2024-02-29" }), true);
});
