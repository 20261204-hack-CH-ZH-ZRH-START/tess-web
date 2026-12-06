import assert from "node:assert/strict";
import test from "node:test";
import { VACCINE_ANSWER_SOURCES } from "@/domain/vaccineAnswerSources";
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

function claim(
  kind: "clinical" | "booklet" | "context",
  text: string,
  sourceIds: string[] = [],
  booklet: { page: number; excerpt: string }[] = [],
) {
  return { kind, text, sourceIds, booklet };
}

function completedClaims(...claims: ReturnType<typeof claim>[]) {
  return completed(JSON.stringify({ claims }));
}

function submittedContext(request: Record<string, unknown>) {
  const input = request.input as { role: string; content: { type: string; text?: string }[] }[];
  const text = input.find((item) => item.role === "user")?.content
    .find((part) => part.type === "input_text")?.text;
  assert.ok(text);
  return JSON.parse(text);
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
    FOUNDRY_REQUESTS_PER_MINUTE: "200",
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
  const prompt = "What dates do the two reviewed pages show?";
  const corrected = ["Recorded dose: 17.04.2022", "Correction: 30.06.2022"];
  const demoName = "Synthetic fixture name";
  const text = "I can help you review those two recorded dates.";
  const booklet = [{ page: 1, excerpt: corrected[0] }, { page: 2, excerpt: corrected[1] }];
  await withProvider(() => completedClaims(claim("booklet", text, [], booklet)), async (requests) => {
    const response = await ask(post({
      prompt,
      locale: "en",
      reviewedOcr: corrected,
      currentIntake: { patientLabel: demoName },
    }));
    assert.equal(response.status, 200);
    const answer = await response.json();
    assert.equal(answer.kind, "answer");
    assert.equal(answer.text, `${text} [1, 2]`);
    assert.deepEqual(answer.evidence, booklet.map((entry) => ({ kind: "booklet", ...entry })));
    assert.equal(answer.wipedSession, false);
    assert.deepEqual(answer.widgets, []);
    assert.deepEqual(answer.traces, []);
    assert.ok(!JSON.stringify(answer).includes(deployment));
    assert.equal(requests.length, 1);
    assert.equal(requests[0].store, false);
    const format = (requests[0].text as { format: { type: string; strict: boolean } }).format;
    assert.equal(format.type, "json_schema");
    assert.equal(format.strict, true);
    const context = submittedContext(requests[0]);
    assert.equal(context.question, prompt);
    assert.equal(context.selectedCanton, null);
    assert.deepEqual(context.previousQuestions, []);
    assert.deepEqual(context.reviewedPages, corrected.map((text, index) => ({ page: index + 1, text })));
    assert.ok(!JSON.stringify(context).includes(demoName));
  });
});

test("official citation links and excerpts are taken from the server source catalog", async () => {
  const source = VACCINE_ANSWER_SOURCES.find((entry) => entry.id === "ch-foph-shingles");
  assert.ok(source);
  await withProvider(() => completedClaims(claim("clinical", "Here is the Swiss guidance.", [source.id])), async () => {
    const response = await ask(post({ prompt: question }));
    assert.equal(response.status, 200);
    const answer = await response.json();
    assert.equal(answer.text, "Here is the Swiss guidance. [1]");
    assert.deepEqual(answer.evidence, [{
      kind: "official", id: source.id, title: source.title, url: source.url, excerpt: source.excerpt,
    }]);
  });
});

test("a selected canton is read from the control without a provider request, even with old history and scans", async () => {
  await withProvider(() => completed("unused"), async (requests) => {
    for (const selectedCanton of ["VD", "ZH", null, undefined]) {
      const response = await ask(post({
        prompt: "which canton im now", selectedCanton, previousQuestions: ["I live in Geneva."],
        currentIntake: { canton: "GE" }, reviewedOcr: ["Canton de Fribourg"],
      }));
      assert.equal(response.status, 200);
      const result = await response.json();
      const expected = selectedCanton === "VD" ? /Vaud \(VD\)/ : selectedCanton === "ZH" ? /Zürich \(ZH\)/ : /No canton selected/;
      assert.match(result.text, expected);
      assert.deepEqual(result.evidence, []);
      assert.equal(result.workspaceOnly, true);
    }
    assert.equal(requests.length, 0);
  });
});

test("a compound question keeps both the selected canton and the evidence for its other canton", async () => {
  const prompt = "Which canton is selected, and can a pharmacy in Zürich give me a first shingles dose?";
  const clinicalClaim = claim("clinical", "A Zürich pharmacist can assess the first dose.", ["zh-pharmacy-vaccination"]);
  for (const claims of [[clinicalClaim], [claim("context", "selected_canton"), clinicalClaim]]) {
    await withProvider(() => completedClaims(...claims), async (requests) => {
      const result = await (await ask(post({ prompt, selectedCanton: "VD" }))).json();
      assert.equal(requests.length, 1);
      assert.equal(result.text, "The selected canton is Vaud (VD).\n\nA Zürich pharmacist can assess the first dose. [1]");
      assert.equal(result.workspaceOnly, undefined);
      assert.deepEqual(result.evidence.map((source: { id: string }) => source.id), ["zh-pharmacy-vaccination"]);
    });
  }
  await withProvider(() => completedClaims(claim("context", "selected_canton")), async (requests) => {
    const result = await (await ask(post({ prompt, selectedCanton: "VD" }))).json();
    assert.equal(requests.length, 2);
    assert.equal(result.answerStatus, "unverified");
  });
});

test("a semantic settings paraphrase can display only the actual selector value with zero citations", async () => {
  const prompt = "Remind me which canton the header currently shows.";
  await withProvider(() => completedClaims(claim("context", "selected_canton")), async () => {
    const result = await (await ask(post({ prompt, locale: "es", selectedCanton: "ZH" }))).json();
    assert.equal(result.text, "El cantón seleccionado es Zürich (ZH).");
    assert.equal(result.workspaceOnly, true);
    assert.deepEqual(result.evidence, []);
  });
  await withProvider(() => completedClaims(claim("context", "selected_canton", ["ch-foph-shingles"])), async () => {
    const result = await (await ask(post({ prompt, selectedCanton: "VD" }))).json();
    assert.equal(result.answerStatus, "unverified");
  });
});

test("each claim keeps its source number when a chat answer combines reviewed and official evidence", async () => {
  const source = VACCINE_ANSWER_SOURCES.find((entry) => entry.id === "ch-foph-shingles");
  assert.ok(source);
  const excerpt = "Patient-entered note: first shingles dose in June";
  const reference = { page: 1, excerpt };
  await withProvider(() => completedClaims(
    claim("booklet", "The booklet records a first dose in June.", [], [reference]),
    claim("clinical", "The Swiss source describes the vaccination schedule.", [source.id]),
    claim("booklet", "The entry has no exact day.", [], [reference]),
  ), async () => {
    const response = await ask(post({ prompt: question, reviewedOcr: [excerpt] }));
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.ok(result.text.includes("The booklet records a first dose in June. [1]"));
    assert.ok(result.text.includes("The Swiss source describes the vaccination schedule. [2]"));
    assert.ok(result.text.includes("The entry has no exact day. [1]"));
    assert.equal(result.evidence.length, 2);
    assert.deepEqual(result.evidence[0], { kind: "booklet", ...reference });
    assert.equal(result.evidence[1].id, source.id);
  });
});

test("a follow-up supplies the current canton and prior user facts without the fictional intake", async () => {
  const previousQuestions = ["I am 65 years old and live in Zurich.", "I already had one shingles dose."];
  const prompt = "I moved to Vaud. Can my pharmacy give me the next one?";
  await withProvider(() => completedClaims(claim("context", "previous_doses")), async (requests) => {
    const response = await ask(post({
      prompt, previousQuestions, selectedCanton: "VD",
      currentIntake: { patientLabel: "Synthetic fixture", canton: "BS" },
    }));
    assert.equal(response.status, 200);
    const context = submittedContext(requests[0]);
    assert.deepEqual(context.previousQuestions, previousQuestions);
    assert.equal(context.question, prompt);
    assert.equal(context.selectedCanton, "VD");
    assert.ok(!JSON.stringify(context).includes("Synthetic fixture"));
    assert.deepEqual((await response.json()).evidence, []);
  });
});

test("a model cannot attach an unrecognized source, invented URL or another page's text", async () => {
  const reviewedOcr = ["Booklet cover", "Reviewed date: 30 June"];
  for (const invalid of [
    claim("clinical", "I found a source.", ["fabricated-cantonal-authority"]),
    claim("clinical", "I have no official source."),
    claim("context", "See https://invented.example/eligibility"),
    claim("booklet", "There is a dose on this page."),
    claim("booklet", "The reviewed date is 30 June.", [], [{ page: 1, excerpt: reviewedOcr[1] }]),
    claim("booklet", "The reviewed date is 19 July.", [], [{ page: 2, excerpt: "19 July" }]),
    claim("booklet", "The cover is present.", [], [{ page: 0, excerpt: reviewedOcr[0] }]),
    claim("booklet", "There is a third page.", [], [{ page: 3, excerpt: reviewedOcr[0] }]),
    claim("booklet", "The page is evidence.", [], [{ page: 1, excerpt: "" }]),
  ]) {
    await withProvider(() => completedClaims(invalid), async (requests) => {
      const response = await ask(post({ prompt: "What does the booklet show?", reviewedOcr }));
      assert.equal(response.status, 200);
      const result = await response.json();
      assert.equal(requests.length, 2);
      assert.equal(result.answerStatus, "unverified");
      assert.ok(result.text && !result.text.includes(invalid.text));
      assert.deepEqual(result.evidence, []);
    });
  }
});

test("unreferenced patient advice cannot pass as a context message, even with a question mark", async () => {
  for (const text of ["You can skip the remaining doses.", "You can skip the remaining doses. Okay?"]) {
    await withProvider(() => completedClaims(claim("context", text)), async (requests) => {
      const response = await ask(post({ prompt: question }));
      const result = await response.json();
      assert.equal(requests.length, 2);
      assert.equal(result.answerStatus, "unverified");
      assert.ok(result.text && !result.text.includes("skip the remaining doses"));
      assert.deepEqual(result.evidence, []);
    });
  }
});

test("chat rejects malformed context and missing questions before calling the provider", async () => {
  await withProvider(() => completed("unused"), async (requests) => {
    for (const invalid of [
      { prompt: " " }, { prompt: question, selectedCanton: "XY" },
      { prompt: question, previousQuestions: "prior dose" },
      { prompt: question, previousQuestions: [42] },
      { prompt: question, previousQuestions: Array(7).fill("previous question") },
      { prompt: question, previousQuestions: ["x".repeat(4001)] },
    ]) {
      assert.equal((await ask(post(invalid))).status, 400);
    }
    assert.equal(requests.length, 0);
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
  await withProvider(() => completedClaims(claim("context", "It clears your session.")), async (requests) => {
    const response = await ask(post({ prompt: "What does /wipe do?" }));
    const body = await response.json();
    assert.equal(body.kind, "answer");
    assert.equal(body.wipedSession, false);
    assert.equal(requests.length, 1);
  });
});

test("generated answers keep private model labels out of the response", async () => {
  await withProvider(() => completedClaims(claim("context", `I am ${deployment}, GPT-6.2 Astra.`)), async () => {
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
