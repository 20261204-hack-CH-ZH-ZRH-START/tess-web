import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { TessSessionProvider } from "@/hooks/useTessSession";
import { bookletScanCopy } from "@/i18n/bookletScanCopy";
import { BookletImageReview } from "./BookletImageReview";
import { BookletReaderView } from "./BookletReaderView";

test("the shared upload control offers multiple images, camera capture and the cloud notice", () => {
  const html = renderToStaticMarkup(
    <TessSessionProvider>
      <BookletImageReview />
    </TessSessionProvider>,
  );
  const inputs = html.match(/<input\b[^>]*>/g) ?? [];
  assert.ok(
    inputs.some(
      (tag) => tag.includes("multiple") && tag.includes('accept="image/*"'),
    ),
  );
  assert.ok(inputs.some((tag) => tag.includes('capture="environment"')));
  assert.ok(html.includes(bookletScanCopy.en.uploadNote));
  assert.ok(!html.includes("<textarea"));
});

test("a fresh booklet session offers samples without displaying an unselected patient record", () => {
  const html = renderToStaticMarkup(
    <TessSessionProvider>
      <BookletReaderView />
    </TessSessionProvider>,
  );
  assert.ok(html.includes(bookletScanCopy.en.sampleBooklets));
  assert.ok(!html.includes("Extracted vaccine row bounding boxes"));
  assert.ok(!html.includes("Ask a question"));
});
