import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { TESS_ICON_CATALOG, TessIcon } from "./IconCatalog";

test("TessIcon renders all 43 registered organic 24x24 animated icons without inline styles", () => {
  assert.equal(TESS_ICON_CATALOG.length, 43);
  for (const entry of TESS_ICON_CATALOG) {
    const html = renderToStaticMarkup(
      <TessIcon name={entry.name} size="md" active={false} />,
    );
    assert.ok(html.includes('viewBox="0 0 24 24"'), entry.name);
    assert.ok(html.includes('stroke-width="1.5"'), entry.name);
    assert.ok(html.includes('aria-hidden="true"'), entry.name);
    assert.ok(!html.includes("style="), entry.name);
  }
});
