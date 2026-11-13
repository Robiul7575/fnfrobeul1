import { describe, expect, it } from 'vitest';
import { isLifetimeExpiry } from '@/lib/accessCodePolicy';

describe('access code expiry', () => {
  it('recognizes the year 9999 marker as lifetime access', () => {
    expect(isLifetimeExpiry('9999-01-01T00:00:00.000Z')).toBe(true);
  });

  it('does not mark a regular expiry as lifetime access', () => {
    expect(isLifetimeExpiry('2026-12-13T00:00:00.000Z')).toBe(false);
  });
});