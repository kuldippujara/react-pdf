import resolveImage from '@react-pdf/image';

import getCanvasBackend from './canvasBackend';
import NinePatch from './ninePatch';
import resolveSource from './resolveSource';

const fetchBackgroundImage = async (node: any) => {
  const src = node?.style?.backgroundImage;
  const { cache } = node.props || {};

  if (!src || !node.box) return;

  try {
    const source = await resolveSource(src);
    if (!source) throw new Error(`Image's source returned ${source}`);

    const image = await resolveImage(source, { cache });
    const sourceData = `data:image/png;base64,${image.data.toString('base64')}`;
    const noTop = !!node.no_top;
    const noBottom = !!node.no_bottom;
    const { width, height } = node.box;
    const scaled = await new NinePatch().scaleImage(
      sourceData,
      Math.max(1, width * 2),
      Math.max(1, (noTop || noBottom ? height + 15 : height) * 2),
    );

    if (!noTop && !noBottom) {
      node.backgroundImage = scaled;
      return;
    }

    const { createCanvas, loadImage } = await getCanvasBackend();
    const canvas = createCanvas(width * 2, height * 2);
    const context = canvas.getContext('2d');
    const backgroundImage = await loadImage(scaled);
    const sourceY = noTop ? 30 : 0;
    context.drawImage(
      backgroundImage,
      0,
      sourceY,
      width * 2,
      height * 2,
      0,
      0,
      width * 2,
      height * 2,
    );
    node.backgroundImage = canvas.toDataURL('image/png');
  } catch (error: any) {
    node.backgroundImage = { width: 0, height: 0, key: null };
    console.warn(error?.message || error);
  }
};

export default fetchBackgroundImage;
