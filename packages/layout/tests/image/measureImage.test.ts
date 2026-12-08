import { describe, expect, test } from 'vitest';

import * as P from '@react-pdf/primitives';
import { SafeImageNode } from '../../src';
import measureImage from '../../src/image/measureImage';

const createImageNode = (): SafeImageNode =>
  ({
    type: P.Image,
    props: { src: '' },
    style: {},
    wasSplit: false,
    image: {
      width: 133,
      height: 118,
      data: Buffer.from([1]),
    },
  }) as SafeImageNode;

const createWideImageNode = (): SafeImageNode =>
  ({
    type: P.Image,
    props: { src: '' },
    style: {},
    wasSplit: false,
    image: {
      width: 400,
      height: 100,
      data: Buffer.from([1]),
    },
  }) as SafeImageNode;

describe('measureImage', () => {
  test('uses intrinsic width when height is exact and width is undefined', () => {
    const page = {
      type: P.Page,
      props: {},
      style: {},
    } as any;
    const measure = measureImage(page, createImageNode());

    const dimensions = measure(0, 0, 23, 1);

    expect(dimensions.width).toBeCloseTo((23 * 133) / 118);
  });

  test('uses intrinsic width when an at-most width constraint is zero', () => {
    const page = {
      type: P.Page,
      props: {},
      style: {},
    } as any;
    const measure = measureImage(page, createImageNode());

    const dimensions = measure(0, 2, 23, 1);

    expect(dimensions.width).toBeCloseTo((23 * 133) / 118);
  });

  test('preserves the intrinsic ratio when max height limits a wide image', () => {
    const page = {
      type: P.Page,
      props: {},
      style: {},
    } as any;
    const measure = measureImage(page, createWideImageNode());

    expect(measure(200, 2, 23, 2)).toEqual({ width: 92, height: 23 });
  });
});
