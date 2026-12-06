import assert from "node:assert/strict";
import test from "node:test";
import { previousPatientQuestions } from "./consultationHistory";

const ageQuestion = "I am 65. Can I get the shingles vaccine?";
const bookletQuestion = "Which dose does this page record?";
const comparisonQuestion = "Do the two pages show the same dose?";

const consultation = [
  {
    question: comparisonQuestion,
    answer: "A previous generated answer about both pages.",
    reviewedPageVersions: ["cover:v1", "inside:v1"],
  },
  {
    question: bookletQuestion,
    answer: "A previous generated answer about the cover.",
    reviewedPageVersions: ["cover:v1"],
  },
  {
    question: ageQuestion,
    answer: "A previous generated answer.",
    reviewedPageVersions: [],
  },
];

test("adding a page preserves earlier patient questions in conversation order", () => {
  assert.deepEqual(
    previousPatientQuestions(consultation, [
      "inside:v1",
      "new-page:v1",
      "cover:v1",
    ]),
    [ageQuestion, bookletQuestion, comparisonQuestion],
  );
});

test("correcting or removing a reviewed page excludes questions that used its old text", () => {
  for (const pages of [["cover:v1", "inside:v2"], ["cover:v1"]]) {
    assert.deepEqual(previousPatientQuestions(consultation, pages), [
      ageQuestion,
      bookletQuestion,
    ]);
  }
  assert.deepEqual(previousPatientQuestions(consultation, []), [ageQuestion]);
  assert.deepEqual(previousPatientQuestions([], []), []);
});

test("the six-question limit applies after removing obsolete questions", () => {
  const turns = Array.from({ length: 9 }, (_, index) => ({
    question: `Question ${9 - index}`,
    reviewedPageVersions: index === 1 ? ["removed-page:v1"] : [],
  }));
  assert.deepEqual(previousPatientQuestions(turns, []), [
    "Question 3",
    "Question 4",
    "Question 5",
    "Question 6",
    "Question 7",
    "Question 9",
  ]);
});
