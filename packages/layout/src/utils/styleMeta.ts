import { matchPercent } from '@react-pdf/fns';
import { SafeStyle } from '@react-pdf/stylesheet';

const resolvedStyles = new WeakSet<object>();
const relativeLineHeights = new WeakMap<object, number>();

export const isStyleResolved = (style: unknown): style is SafeStyle =>
  !!style && typeof style === 'object' && resolvedStyles.has(style);

export const markStyleResolved = <T extends object>(style: T): T => {
  resolvedStyles.add(style);
  return style;
};

export const getRelativeLineHeight = (style: unknown): number | undefined =>
  style && typeof style === 'object'
    ? relativeLineHeights.get(style)
    : undefined;

export const setRelativeLineHeight = (style: object, ratio: number) => {
  relativeLineHeights.set(style, ratio);
};

export const parseRelativeLineHeight = (value: unknown): number | undefined => {
  if (value === '' || value == null) return undefined;

  const percent = matchPercent(value as any);
  if (percent) return percent.percent;

  const num = Number(value);
  return Number.isNaN(num) ? undefined : num;
};

export const copyStyleMeta = <T extends object>(
  source: unknown,
  target: T,
): T => {
  if (isStyleResolved(source)) markStyleResolved(target);

  const ratio = getRelativeLineHeight(source);
  if (ratio !== undefined) setRelativeLineHeight(target, ratio);

  return target;
};
