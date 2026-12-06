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

test("selector lookups leave room for patient facts and mixed questions in follow-up history", () => {
  const patientQuestions = [
    ageQuestion,
    "I live in Lausanne. Which canton is that?",
    "Which canton is selected, and can I get a first dose at a pharmacy there?",
    bookletQuestion,
  ];
  const lookups = Array<string>(7).fill("which canton im now");
  const newestFirst = [...patientQuestions, ...lookups, "/canton which canton im now"]
    .reverse()
    .map((question) => ({ question, reviewedPageVersions: [] }));
  assert.deepEqual(previousPatientQuestions(newestFirst, []), patientQuestions);
});

test("a server-identified settings answer stays out of the clinical history for any phrasing", () => {
  const turns = [
    { question: "Which choice is highlighted in the toolbar?", reviewedPageVersions: [], workspaceOnly: true },
    { question: ageQuestion, reviewedPageVersions: [] },
  ];
  assert.deepEqual(previousPatientQuestions(turns, []), [ageQuestion]);
});
