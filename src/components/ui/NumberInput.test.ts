import type { ReactElement } from 'react';
import { beforeEach, expect, test, vi } from 'vitest';

// The suite has no DOM, so the component runs on a minimal stand-in for the three hooks it uses.
const hooks = vi.hoisted(() => ({ slots: [] as unknown[], at: 0, effects: [] as (() => void)[] }));
vi.mock('react', async (original) => ({
  ...(await original<typeof import('react')>()),
  useState: (init: unknown) => {
    const i = hooks.at++;
    if (!(i in hooks.slots)) hooks.slots[i] = init;
    const set = (v: unknown) => {
      hooks.slots[i] = typeof v === 'function' ? v(hooks.slots[i]) : v;
    };
    return [hooks.slots[i], set];
  },
  useRef: (init: unknown) => {
    const i = hooks.at++;
    return (hooks.slots[i] ??= { current: init });
  },
  useEffect: (run: () => void, deps: unknown[]) => {
    const i = hooks.at++;
    const prev = hooks.slots[i] as unknown[] | undefined;
    if (!prev || deps.some((d, k) => d !== prev[k])) hooks.effects.push(run);
    hooks.slots[i] = deps;
  },
}));
import { NumberInput } from './NumberInput';

type InputProps = {
  value: string;
  onFocus: () => void;
  onBlur: () => void;
  onChange: (e: { target: { value: string } }) => void;
};

let stored: number;
function render(): InputProps {
  for (;;) {
    hooks.at = 0;
    const el = NumberInput({
      value: stored,
      zeroAsEmpty: true,
      onChange: (n) => (stored = Math.min(2000, Math.max(0, n))),
    }) as ReactElement<InputProps>;
    if (!hooks.effects.length) return el.props;
    hooks.effects.splice(0).forEach((run) => run());
  }
}
function type(text: string): string {
  render().onFocus();
  render().onChange({ target: { value: text } });
  render().onBlur();
  return render().value;
}

beforeEach(() => {
  stored = 100;
  hooks.slots.length = 0;
});

test('after leaving the field it shows the value that was stored, not the one refused', () => {
  expect(type('5000')).toBe('2000');
  expect(type('7000')).toBe('2000');
  expect(type('-5')).toBe('');
  expect(type('42.195')).toBe('42.195');
});
