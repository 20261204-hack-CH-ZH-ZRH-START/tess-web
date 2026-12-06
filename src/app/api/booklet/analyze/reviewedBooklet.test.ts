import assert from "node:assert/strict";
import test from "node:test";
import { ApiRequestError, readJsonObject } from "@/infrastructure/apiRequest";
import { POST as ask } from "../../chat/run/route";
import { POST as scan } from "./route";

const baseUrl = "https://test-resource.openai.azure.com/openai/v1";
const deployment = "private-test-deployment";
const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a1wcAAAAASUVORK5CYII=";
const upload = {
  fileName: "B1-Meier.png",
  mimeType: "image/png",
  base64Data: png,
};
const question = "65 years old, am I allowed to take the schingels vaccine?";

function post(body: unknown) {
  return new Request("https://example.test/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function completed(text: string) {
  return Response.json({
    model: deployment,
    status: "completed",
    output: [{ type: "message", content: [{ type: "output_text", text }] }],
  });
}

async function withProvider(
  respond: () => Response | Promise<Response>,
  check: (requests: Record<string, unknown>[]) => Promise<void>,
  limits: Record<string, string> = {},
) {
  const requests: Record<string, unknown>[] = [];
  const env = {
    OPENAI_API_BASE_URL: baseUrl,
    AZURE_OPENAI_API_KEY: "test-credential",
    AZURE_OPENAI_DEPLOYMENT: deployment,
    TESS_AI_COVENANT_URL: "",
    ...limits,
  };
  const original = Object.fromEntries(
    Object.keys(env).map((key) => [key, process.env[key]]),
  );
  const originalFetch = globalThis.fetch;
  Object.assign(process.env, env);
  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    assert.equal(request.url, `${baseUrl}/responses`);
    requests.push(await request.json());
    return respond();
  };
  try {
    await check(requests);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("a preset filename still sends the actual image and returns literal OCR", async () => {
  const text = "Impfungen\n17.04.2022  [unclear]";
  await withProvider(() => completed(text), async (requests) => {
    const response = await scan(post(upload));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { text });
    assert.equal(requests.length, 1);
    assert.equal(requests[0].model, deployment);
    assert.equal(requests[0].store, false);
    const input = JSON.stringify(requests[0].input);
    assert.ok(input.includes(`data:image/png;base64,${png}`));
    assert.ok(!input.includes(upload.fileName));
  });
});

test("unreadable pages and invalid image bytes never create patient entries", async () => {
  await withProvider(() => completed("[[NO_READABLE_TEXT]]"), async (requests) => {
    const blank = await scan(post(upload));
    assert.equal(blank.status, 200);
    assert.deepEqual(await blank.json(), { text: "" });
    const invalid = await scan(post({ ...upload, base64Data: "bm90IGFuIGltYWdl" }));
    assert.ok(invalid.status >= 400 && invalid.status < 500);
    assert.equal(requests.length, 1);
  });
});

test("the answer uses the question and edited OCR across pages, excluding preset history", async () => {
  const corrected = ["Recorded dose: 17.04.2022", "Correction: 30.06.2022"];
  const demoName = "Synthetic fixture name";
  const text = "I can help you review those two recorded dates.";
  await withProvider(() => completed(text), async (requests) => {
    const response = await ask(post({
      prompt: question,
      locale: "en",
      reviewedOcr: corrected,
      currentIntake: { patientLabel: demoName },
    }));
    assert.equal(response.status, 200);
    const answer = await response.json();
    assert.equal(answer.kind, "answer");
    assert.equal(answer.text, text);
    assert.equal(answer.wipedSession, false);
    assert.deepEqual(answer.widgets, []);
    assert.deepEqual(answer.traces, []);
    assert.ok(!JSON.stringify(answer).includes(deployment));
    assert.equal(requests.length, 1);
    assert.equal(requests[0].store, false);
    const input = JSON.stringify(requests[0].input);
    assert.ok(input.includes(question));
    for (const page of corrected) assert.ok(input.includes(page));
    assert.ok(!input.includes(demoName));
  });
});

test("chat refuses excess pages and oversized reviewed text before inference", async () => {
  await withProvider(() => completed("unused"), async (requests) => {
    for (const reviewedOcr of [Array(9).fill("page"), ["x".repeat(12_001)]]) {
      const response = await ask(post({ prompt: question, reviewedOcr }));
      assert.ok(response.status >= 400 && response.status < 500);
    }
    assert.equal(requests.length, 0);
  });
});

test("an empty or unavailable provider cannot yield a fabricated answer or scan", async () => {
  for (const respond of [
    () => completed(""),
    () => Response.json({ error: { message: deployment } }, { status: 403 }),
  ]) {
    await withProvider(respond, async (requests) => {
      for (const response of [
        await scan(post(upload)),
        await ask(post({ prompt: question })),
      ]) {
        assert.ok(response.status >= 400);
        const body = await response.json();
        assert.equal(typeof body.error, "string");
        assert.equal(body.text, undefined);
        assert.ok(!JSON.stringify(body).includes(deployment));
      }
      assert.equal(requests.length, 2);
    });
  }
});

test("the wipe command clears the session without calling the provider", async () => {
  await withProvider(() => completed("unused"), async (requests) => {
    const response = await ask(post({ prompt: "/wipe", reviewedOcr: ["page"] }));
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.kind, "command");
    assert.equal(result.wipedSession, true);
    assert.equal(requests.length, 0);
  });
});

test("a question that mentions /wipe does not clear the session", async () => {
  await withProvider(() => completed("It clears your session."), async (requests) => {
    const response = await ask(post({ prompt: "What does /wipe do?" }));
    const body = await response.json();
    assert.equal(body.kind, "answer");
    assert.equal(body.wipedSession, false);
    assert.equal(requests.length, 1);
  });
});

test("generated answers keep private model labels out of the response", async () => {
  await withProvider(() => completed(`I am ${deployment}, GPT-6.2 Astra.`), async () => {
    const result = await ask(post({ prompt: "Who are you?" }));
    assert.equal(result.status, 200);
    const body = await result.json();
    assert.equal(body.text, "I am Tess, Tess.");
  });
});

test("chat and image scans share capacity and release it after an upstream error", async () => {
  let entered!: () => void;
  const started = new Promise<void>((resolve) => { entered = resolve; });
  let release!: (response: Response) => void;
  const paused = new Promise<Response>((resolve) => { release = resolve; });
  let first = true;
  await withProvider(() => {
    if (!first) return completed("Readable page");
    first = false;
    entered();
    return paused;
  }, async (requests) => {
    const answering = ask(post({ prompt: question }));
    try {
      await Promise.race([started, answering.then(() => assert.fail("Provider was never reached"))]);
      assert.equal((await scan(post(upload))).status, 429);
      assert.equal(requests.length, 1);
    } finally {
      release(new Response(null, { status: 503 }));
      await answering;
    }
    assert.equal((await scan(post(upload))).status, 200);
  }, { FOUNDRY_MAX_CONCURRENT: "1" });
});

test("the JSON stream cap counts bytes and works without a Content-Length header", async () => {
  const input = post({ text: "é" });
  assert.equal(input.headers.get("content-length"), null);
  const characterLength = JSON.stringify({ text: "é" }).length;
  await assert.rejects(
    readJsonObject(input, characterLength),
    (error: unknown) => error instanceof ApiRequestError && error.status === 413,
  );
  assert.deepEqual(await readJsonObject(post({ text: "é" }), characterLength + 1), {
    text: "é",
  });
});
