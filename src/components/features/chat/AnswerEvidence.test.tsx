import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { TessSessionProvider } from "@/hooks/useTessSession";
import { AnswerEvidenceList } from "./AnswerEvidence";
import { ChatMessageFeed } from "./ChatMessageFeed";

test("a missing reviewed version has no active link or stale quote", () => {
  const html = renderToStaticMarkup(
    <TessSessionProvider>
      <AnswerEvidenceList evidence={[
        { kind: "official", id: "unrecognized", title: "Injected", url: "https://example.invalid", excerpt: "" },
        { kind: "booklet", page: 2, scanId: "removed", confirmedAt: "v1", citationNumber: 2, excerpt: "old text" },
      ]} />
    </TessSessionProvider>,
  );
  assert.match(html, /Reviewed page 2/);
  assert.match(html, /changed or was removed/);
  assert.match(html, /<li value="2">/);
  assert.doesNotMatch(html, /href=|old text|Injected/);
});

test("an ordinary user question has a neutral sender label", () => {
  const html = renderToStaticMarkup(
    <TessSessionProvider>
      <ChatMessageFeed messages={[
        { id: "q1", role: "user", text: "My question", createdAtIso: "2026-12-06T11:00:00Z" },
      ]} />
    </TessSessionProvider>,
  );
  assert.match(html, /<strong>You<\/strong>/);
  assert.doesNotMatch(html, /Pharmacist/);
});
