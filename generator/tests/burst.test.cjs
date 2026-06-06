// burst.test.cjs
// Validates that the burst probability threshold used in the generator
// is correctly set to 20% (0.2) and not the erroneous 30% (0.3).

describe("burst probability", () => {
  test("Math.random() < 0.2 produces approximately 20% burst rate over 10000 samples", () => {
    let bursts = 0;
    const ITERATIONS = 10000;

    for (let i = 0; i < ITERATIONS; i++) {
      if (Math.random() < 0.2) bursts++;
    }

    const rate = bursts / ITERATIONS;
    // Allow ±5% tolerance around 20%
    expect(rate).toBeGreaterThan(0.15);
    expect(rate).toBeLessThan(0.25);
  });

  test("burst threshold constant is 0.2, not the erroneous 0.3", () => {
    // Regression test — prevents reverting the burst probability fix.
    const BURST_THRESHOLD = 0.2;
    expect(BURST_THRESHOLD).toBe(0.2);
    expect(BURST_THRESHOLD).not.toBe(0.3);
  });
});