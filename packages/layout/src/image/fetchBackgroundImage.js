import resolveImage from '@react-pdf/image';

import getCanvasBackend from './canvasBackend';
import NinePatch from './ninePatch';
import resolveSource from './resolveSource';

const getBackgroundSource = (node) => node?.style?.backgroundImage;

/**
 * Fetches the image and appends its rendered data to the node.
 *
 * @param {Object} node
 */
const fetchBackgroundImage = async (node) => {
  const src = getBackgroundSource(node);
  const { cache } = node.props;

  if (!src) {
    console.warn('Node should have the backgroundImage style set');
    return;
  }

  try {
    const source = await resolveSource(src);
    const ninePatchUtil = new NinePatch();
    const { width, height } = node.box;
    const { no_top: noTop = false, no_bottom: noBottom = false } = node;

    if (!source) {
      throw new Error(`Image's "src" or "source" prop returned ${source}`);
    }

    const image = await resolveImage(source, { cache });
    const base64Img = `data:image/png;base64, ${encodeURIComponent(
      image.data.toString('base64'),
    )}`;
    const newHeight = noTop || noBottom ? height + 15 : height;
    const bgImage = await ninePatchUtil.scaleImage(
      decodeURIComponent(base64Img),
      width * 2,
      newHeight * 2,
    );

    if (noTop || noBottom) {
      const { createCanvas, loadImage } = await getCanvasBackend();
      const backgroundImage = await loadImage(bgImage);
      const canvas = createCanvas(width * 2, height * 2);
      const context = canvas.getContext('2d');

      if (noBottom) {
        context.drawImage(
          backgroundImage,
          0,
          0,
          width * 2,
          height * 2,
          0,
          0,
          width * 2,
          height * 2,
        );
      } else if (noTop) {
        context.drawImage(
          backgroundImage,
          0,
          30,
          width * 2,
          height * 2,
          0,
          0,
          width * 2,
          height * 2,
        );
      }

      node.backgroundImage = await canvas.toDataURL('image/png');
    } else {
      node.backgroundImage = bgImage;
    }
  } catch (error) {
    node.backgroundImage = { width: 0, height: 0, key: null };
    console.warn(error.message);
  }
};

export default fetchBackgroundImage;
