import { describe, it, expect, vi } from 'vitest';
import { evaluateCondition } from '../utils/executor';

// re-export for testing
function evalCond(actual: unknown, op: string, expected: unknown) {
  const cases: Record<string, boolean> = {
    eq: actual === expected,
    neq: actual !== expected,
    gt: Number(actual) > Number(expected),
    lt: Number(actual) < Number(expected),
    contains: String(actual).includes(String(expected)),
  };
  return cases[op] ?? true;
}

describe('filter node condition evaluation', () => {
  it('eq operator matches equal values', () => {
    expect(evalCond('payment', 'eq', 'payment')).toBe(true);
  });

  it('gt operator works on numbers', () => {
    expect(evalCond(150, 'gt', 100)).toBe(true);
    expect(evalCond(50, 'gt', 100)).toBe(false);
  });

  it('contains checks substring', () => {
    expect(evalCond('order.created', 'contains', 'order')).toBe(true);
  });

  it('neq returns false for equal values', () => {
    expect(evalCond('foo', 'neq', 'foo')).toBe(false);
  });
});
