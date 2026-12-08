import { isNil } from '@react-pdf/fns';

import clipNode from '../operations/clipNode';
import parseColor from '../utils/parseColor';
import { Context } from '../types';
import { SafeNode } from '@react-pdf/layout';

const drawBackground = (ctx: Context, node: SafeNode) => {
  if (!node.box) return;

  const { top, left, width, height } = node.box;
  const color = parseColor(node.style.backgroundColor);
  const nodeOpacity = isNil(node.style?.opacity) ? 1 : node.style.opacity;
  const opacity = Math.min(color.opacity, nodeOpacity);

  ctx
    .fillOpacity(opacity)
    .fillColor(color.value)
    .rect(left, top, width, height)
    .fill();
};

const drawBackgroundImage = (ctx: Context, node: any) => {
  if (!node.backgroundImage || !node.box) return;

  const { top, left, width, height } = node.box;
  const opacity = isNil(node.style?.opacity) ? 1 : node.style.opacity;

  ctx.fillOpacity(opacity).image(node.backgroundImage, left, top, {
    fit: [width, height],
    align: 'center',
    valign: 'center',
  });

  // The source background is a border/texture image. Keep the content area
  // clear while retaining the generated image around its edges.
  const {
    borderTopLeftRadius = 0,
    borderTopRightRadius = 0,
    borderBottomRightRadius = 0,
    borderBottomLeftRadius = 0,
  } = node.style || {};
  const radius = Math.max(
    borderTopLeftRadius,
    borderTopRightRadius,
    borderBottomRightRadius,
    borderBottomLeftRadius,
  );
  const inset = 3;
  const extraHeight = node.no_top ? 10 : node.no_bottom ? 30 : 0;

  ctx
    .roundedRect(
      left + inset,
      top + inset - (node.no_top ? 10 : 0),
      width - inset * 2,
      height - inset * 2 + extraHeight,
      radius,
    )
    .fillColor('#FFFFFF')
    .fillOpacity(1)
    .fill();
};

const renderBackground = (ctx: Context, node: SafeNode) => {
  const hasBackground = !!node.box && !!node.style?.backgroundColor;

  if (hasBackground) {
    ctx.save();
    clipNode(ctx, node);
    drawBackground(ctx, node);
    ctx.restore();
  }

  const hasBackgroundImage =
    !!node.box && !!(node.style as any)?.backgroundImage;

  if (hasBackgroundImage) {
    ctx.save();
    drawBackgroundImage(ctx, node);
    ctx.restore();
  }
};

export default renderBackground;
