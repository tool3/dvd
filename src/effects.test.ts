import { describe, it, expect } from 'vitest';
import dvd from './api';

const SCRIPT = 'Set Theme dracula\nSet Width 600\nSet Height 200\nSet Title "dvd"\nType "echo hello"\nEnter\nSleep 300ms';

// Two dvd() runs of one script are never byte-identical — the vctrfx scope is
// derived from the source and the frame timings come off the wall clock — so
// these assert which effects landed, not that two renders match.
const marks = (svg: string) => ({
  scanlines: svg.includes('-scanlines-'),
  halftone: svg.includes('-halftone-'),
  grain: svg.includes('-grain-'),
});

describe('effects', () => {
  it('applies a preset passed as an option', async () => {
    const plain = await dvd(SCRIPT, {});
    const fx = await dvd(SCRIPT, { effects: 'crt' });
    expect(fx.svg.length).toBeGreaterThan(plain.svg.length);
    expect(marks(plain.svg).scanlines).toBe(false);
    expect(marks(fx.svg).scanlines).toBe(true);
  });

  it('reads Set Effects out of the script', async () => {
    const fx = await dvd(`Set Effects "newsprint"\n${SCRIPT}`, {});
    expect(marks(fx.svg).halftone).toBe(true);
  });

  it('lets the option override the script, like every other option', async () => {
    const fx = await dvd(`Set Effects "newsprint"\n${SCRIPT}`, { effects: 'crt' });
    expect(marks(fx.svg)).toMatchObject({ scanlines: true, halftone: false });
  });

  it('keeps the script\u2019s own stack when no option is passed', async () => {
    const fx = await dvd(`Set Effects "newsprint"\n${SCRIPT}`, {});
    expect(marks(fx.svg)).toMatchObject({ halftone: true, scanlines: false });
  });

  it('accepts specs as well as a string', async () => {
    const fx = await dvd(SCRIPT, { effects: [{ scanlines: { gap: 3 } }, { grain: { amount: 0.4 } }] });
    expect(marks(fx.svg)).toMatchObject({ scanlines: true, grain: true });
  });

  it('accepts the config form with vctrfx settings', async () => {
    const fx = await dvd(SCRIPT, { effects: { use: 'grain', seed: 'hero', animate: false } });
    expect(marks(fx.svg).grain).toBe(true);
  });

  it('rejects an unknown effect with a suggestion', async () => {
    await expect(dvd(SCRIPT, { effects: 'scanline' })).rejects.toThrow(/Did you mean "scanlines"/);
  });
});
