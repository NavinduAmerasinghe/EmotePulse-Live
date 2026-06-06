import { settings, stats } from "./state.js";

export function registerRoutes(app) {
  app.get("/health", (_req, res) =>
    res.json({ status: "ok", service: "server-b" }),
  );

  app.get("/stats", (_req, res) => res.json(stats));

  app.get("/settings", (_req, res) => res.json(settings));

  app.get("/settings/interval", (_req, res) =>
    res.json({ interval: settings.interval }),
  );

  app.put("/settings/interval", (req, res) => {
    const { interval } = req.body || {};
    if (!Number.isInteger(interval) || interval < 1 || interval > 10000) {
      return res
        .status(400)
        .json({ error: "interval must be an integer between 1 and 10000" });
    }

    settings.interval = interval;
    return res.json({ interval: settings.interval });
  });

  app.get("/settings/threshold", (_req, res) =>
    res.json({ threshold: settings.threshold }),
  );

  app.put("/settings/threshold", (req, res) => {
    const { threshold } = req.body || {};
    if (typeof threshold !== "number" || threshold <= 0 || threshold >= 1) {
      return res
        .status(400)
        .json({ error: "threshold must be a number strictly between 0 and 1" });
    }

    settings.threshold = threshold;
    return res.json({ threshold: settings.threshold });
  });

  app.get("/settings/allowed-emotes", (_req, res) =>
    res.json({ allowedEmotes: settings.allowedEmotes }),
  );

  app.put("/settings/allowed-emotes", (req, res) => {
    const { allowedEmotes } = req.body || {};
    if (
      !Array.isArray(allowedEmotes) ||
      allowedEmotes.length === 0 ||
      !allowedEmotes.every((emote) => typeof emote === "string" && emote.length > 0)
    ) {
      return res
        .status(400)
        .json({ error: "allowedEmotes must be a non-empty array of strings" });
    }

    settings.allowedEmotes = allowedEmotes;
    return res.json({ allowedEmotes: settings.allowedEmotes });
  });

  app.use((_req, res) => res.status(404).json({ error: "not found" }));
}
