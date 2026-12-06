import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AnimatedIcon } from "./AnimatedIcon";

test("AnimatedIcon renders decorative aria-hidden SVG by default", () => {
  const html = renderToStaticMarkup(
    <AnimatedIcon
      size="lg"
      motion="pop"
      primary={<circle cx="12" cy="12" r="8" />}
      accent={<path d="M12 8v8M8 12h8" />}
    />,
  );
  assert.ok(html.includes('viewBox="0 0 24 24"'));
  assert.ok(html.includes('aria-hidden="true"'));
  assert.ok(html.includes('data-motion="pop"'));
  assert.ok(!html.includes("style="));
});

test("AnimatedIcon renders role=img and accessible title when title prop is supplied", () => {
  const html = renderToStaticMarkup(
    <AnimatedIcon
      title="Counter Triage"
      active={true}
      primary={<circle cx="12" cy="12" r="8" />}
    />,
  );
  assert.ok(html.includes('role="img"'));
  assert.ok(html.includes("Counter Triage"));
  assert.ok(html.includes('data-animating="true"'));
});
