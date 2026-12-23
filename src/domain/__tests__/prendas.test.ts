import { describe, expect, it } from '@jest/globals';
import { drawPrenda, PRENDAS } from '../prendas';

describe('drawPrenda', () => {
  it('given a random value, when drawing, then returns a prenda from the list', () => {
    expect(PRENDAS).toContain(drawPrenda(() => 0.5, null));
  });

  it('given the previous prenda, when the draw lands on it, then returns another one', () => {
    const previous = drawPrenda(() => 0, null);
    expect(drawPrenda(() => 0, previous)).not.toBe(previous);
  });

  it('given the last slot, when drawing, then stays inside the list', () => {
    expect(PRENDAS).toContain(drawPrenda(() => 0.9999, null));
  });

  it('given the list, when checked, then has no duplicates', () => {
    expect(new Set(PRENDAS).size).toBe(PRENDAS.length);
  });
});
