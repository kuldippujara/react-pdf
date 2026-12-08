type CanvasBackend = {
  createCanvas: (width: number | string, height?: number) => any;
  Image: any;
  loadImage: (src: string) => Promise<any>;
};

const createBrowserBackend = (): CanvasBackend => {
  const createCanvas = (width: number, height?: number) => {
    const canvas = globalThis.document.createElement('canvas');
    canvas.width = width;
    if (typeof height === 'number') canvas.height = height;
    return canvas;
  };

  const Image = globalThis.Image;
  const loadImage = (src: string) =>
    new Promise<any>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });

  return { createCanvas, Image, loadImage };
};

const getCanvasBackend = async (): Promise<CanvasBackend> => {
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
    createCanvas: (width: number | string, height?: number) =>
      new backend.Canvas(width as any, height),
  } as CanvasBackend;
};

export default getCanvasBackend;
