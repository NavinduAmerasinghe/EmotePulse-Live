let analyzeRawEmote;
let analyzeAndPublish;
let settings;
let stats;

const published = [];

beforeAll(async () => {
  ({ analyzeRawEmote, analyzeAndPublish } = await import("../src/analytics.js"));
  ({ settings, stats } = await import("../src/state.js"));

  const { setPublishChannel } = await import("../src/analytics.js");
  setPublishChannel({
    publish: (_exchange, _key, buf) => {
      published.push(JSON.parse(buf.toString()));
    },
  });
});

beforeEach(() => {
  settings.interval = 5;
  settings.threshold = 0.5;
  published.length = 0;
  stats.totalRaw = 0;
  stats.totalAggregations = 0;
  stats.totalSignificant = 0;
  analyzeAndPublish(); // drain any leftover buffer from previous test
  published.length = 0; // clear publish spy again after drain
});

describe("analyzeRawEmote — buffer behaviour", () => {
  test("does not publish before the interval count is reached", () => {
    const ts = "2025-01-01T12:00:00.000Z";
    for (let i = 0; i < settings.interval - 1; i++) {
      analyzeRawEmote({ emote: "😀", timestamp: ts });
    }
    expect(published.length).toBe(0);
  });

  test("triggers analysis exactly when interval count is reached", () => {
    const ts = "2025-01-01T12:01:00.000Z";
    for (let i = 0; i < settings.interval; i++) {
      analyzeRawEmote({ emote: "😀", timestamp: ts });
    }
    expect(published.length).toBeGreaterThan(0);
  });
});

describe("analyzeAndPublish — significance detection", () => {
  test("publishes a significant moment when emote ratio exceeds threshold", () => {
    const ts = "2025-01-01T12:02:00.000Z";
    // 3 out of 4 = 0.75 ratio, above threshold of 0.5
    analyzeRawEmote({ emote: "😡", timestamp: ts });
    analyzeRawEmote({ emote: "😡", timestamp: ts });
    analyzeRawEmote({ emote: "😡", timestamp: ts });
    analyzeRawEmote({ emote: "😀", timestamp: ts });
    analyzeAndPublish();
    expect(published.some((m) => m.emote === "😡")).toBe(true);
  });

  test("does not publish when all emote ratios are below threshold", () => {
    const ts = "2025-01-01T12:03:00.000Z";
    // All emotes equally distributed — ratio 0.25 each, below threshold of 0.5
    analyzeRawEmote({ emote: "😡", timestamp: ts });
    analyzeRawEmote({ emote: "😀", timestamp: ts });
    analyzeRawEmote({ emote: "😮", timestamp: ts });
    analyzeRawEmote({ emote: "😂", timestamp: ts });
    analyzeAndPublish();
    expect(published.length).toBe(0);
  });
});