// src/types/html2pdf.d.ts

declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | [number, number, number, number];
    filename?: string;
    image?: { type: 'jpeg' | 'png', quality: number };
    html2canvas?: any; // You can refine this if you need specific html2canvas options
    jsPDF?: { unit: string, format: string | [number, number], orientation: 'portrait' | 'landscape' };
    pagebreak?: { mode: 'avoid-all' | 'css' | 'legacy' | 'specify' | 'auto', before?: string, after?: string, avoid?: string };
    enableLinks?: boolean;
    offset?: { x: number, y: number };
    fallback?: { enable: boolean, limit: number, render: (element: HTMLElement) => Promise<any> };
    // Add other options as needed
  }

  interface Html2Pdf {
    (element: HTMLElement, options?: Html2PdfOptions): Html2Pdf;
    from(element: HTMLElement): Html2Pdf;
    set(options: Html2PdfOptions): Html2Pdf;
    save(): Promise<void>;
    outputPdf(type: 'datauristring' | 'dataurlstring' | 'dataurlnewwindow' | 'blob' | 'arraybuffer' | 'base64', options?: any): string | ArrayBuffer | Blob;
    output(type: 'datauristring' | 'dataurlstring' | 'dataurlnewwindow' | 'blob' | 'arraybuffer' | 'base64', options?: any): string | ArrayBuffer | Blob;
    // You might need to add more methods if you use them, like get(): Promise<jsPDF>
  }

  const html2pdf: Html2Pdf;
  export default html2pdf;
}