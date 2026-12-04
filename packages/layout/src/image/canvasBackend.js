const createBrowserBackend = () => {
  const createCanvas = (width, height) => {
    const canvas = globalThis.document.createElement('canvas');
    if (typeof width === 'number') canvas.width = width;
    if (typeof height === 'number') canvas.height = height;
    return canvas;
  };

  const Image = globalThis.Image;
  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });

  return { createCanvas, Image, loadImage };
};

const getCanvasBackend = async () => {
  if (
    typeof globalThis.document !== 'undefined' &&
    typeof globalThis.Image === 'function'
  ) {
    return createBrowserBackend();
  }

  const packageName = 'skia-canvas';
  const backend = await import(
    /* @vite-ignore */ /* webpackIgnore: true */ packageName
  );

  return {
    ...backend,
    createCanvas: (width, height) => new backend.Canvas(width, height),
  };
};

export default getCanvasBackend;
