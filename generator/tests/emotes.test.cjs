describe("pickEmote", () => {
  test("returns only allowed emotes", async () => {
    const { pickEmote } = await import("../src/emotes.js");
    const allowed = new Set(["😀", "😡", "😮", "😂", "👍"]);

    for (let i = 0; i < 20; i += 1) {
      expect(allowed.has(pickEmote())).toBe(true);
    }
  });
});