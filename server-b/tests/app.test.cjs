const request = require("supertest");

let app;
let settings;
let DEFAULT_ALLOWED_EMOTES;

beforeAll(async () => {
  ({ app } = await import("../src/app.js"));
  ({ settings, DEFAULT_ALLOWED_EMOTES } = await import("../src/state.js"));
});

beforeEach(() => {
  settings.interval = 10;
  settings.threshold = 0.15;
  settings.allowedEmotes = [...DEFAULT_ALLOWED_EMOTES];
});

describe("server-b REST API", () => {
  test("GET /health returns ok", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("GET /settings returns interval, threshold, allowedEmotes", async () => {
    const response = await request(app).get("/settings");

    expect(response.status).toBe(200);
    expect(typeof response.body.interval).toBe("number");
    expect(typeof response.body.threshold).toBe("number");
    expect(Array.isArray(response.body.allowedEmotes)).toBe(true);
  });

  test("PUT /settings/interval updates interval", async () => {
    const response = await request(app)
      .put("/settings/interval")
      .send({ interval: 25 });

    expect(response.status).toBe(200);
    expect(response.body.interval).toBe(25);
  });

  test("PUT /settings/threshold updates threshold", async () => {
    const response = await request(app)
      .put("/settings/threshold")
      .send({ threshold: 0.3 });

    expect(response.status).toBe(200);
    expect(response.body.threshold).toBe(0.3);
  });

  test("PUT /settings/allowed-emotes updates allowed emotes", async () => {
    const allowedEmotes = ["😀", "😂"];
    const response = await request(app)
      .put("/settings/allowed-emotes")
      .send({ allowedEmotes });

    expect(response.status).toBe(200);
    expect(response.body.allowedEmotes).toEqual(allowedEmotes);
  });

  test("invalid interval returns 400", async () => {
    const response = await request(app)
      .put("/settings/interval")
      .send({ interval: 0 });

    expect(response.status).toBe(400);
  });

  test("invalid threshold returns 400", async () => {
    const response = await request(app)
      .put("/settings/threshold")
      .send({ threshold: 1 });

    expect(response.status).toBe(400);
  });
});