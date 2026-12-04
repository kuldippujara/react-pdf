import 'pdfkit';

declare module 'pdfkit' {
  namespace PDFKit {
    interface PDFDocument {
      initForm(options?: { embedFonts?: boolean }): this;
      image(src: any, x?: number, y?: number, options?: any): this;
      image(src: any, options?: any): this;
    }
  }
}

export { default } from 'pdfkit';
export * from 'pdfkit';
export declare function registerStdFonts(...fontData: unknown[]): void;
