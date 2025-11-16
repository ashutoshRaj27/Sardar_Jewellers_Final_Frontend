// src/admin/components/InvoiceDisplay.tsx
import React, { useRef, useEffect } from 'react';
import { Download, Printer } from 'lucide-react';
// For PDF generation
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface InvoiceProduct {
  id: string;
  itemName: string;
  materialType: string;
  purity: string;
  weight: number; // in grams
  quantity: number;
  unitPrice: number; // Calculated live metal price per gram/kg
  makingCharges: number;
  discount: number; // Percentage
  tax: number;     // Percentage
  calculatedItemTotal: number;
}

interface InvoiceData {
    invoiceNumber: string;
    invoiceDate: string;
    customerDetails: {
        name: string;
        phone: string;
        email: string;
        address: string;
    };
    products: InvoiceProduct[];
    summary: {
        subtotal: number;
        totalDiscount: number;
        totalTax: number;
        grandTotal: number;
    };
    liveRatesUsed: {
        city: string;
        gold24K_per_gram: number | null;
        silverKg: number | null;
    };
}

interface InvoiceDisplayProps {
  invoiceData: InvoiceData;
}

const InvoiceDisplay: React.FC<InvoiceDisplayProps> = ({ invoiceData }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Helper to format currency
  const formatCurrency = (amount: number | null) => {
    if (amount === null || isNaN(amount)) return '₹0.00';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleDownloadPdf = async () => {
    if (invoiceRef.current) {
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2, // Increase scale for better resolution
        useCORS: true, // Needed if you have images from external domains
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4'); // 'p' for portrait, 'mm' for units, 'a4' for size
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
    }
  };

  const handlePrint = () => {
    if (invoiceRef.current) {
      const printContents = invoiceRef.current.innerHTML;
      const originalContents = document.body.innerHTML;

      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents; // Restore original content
      window.location.reload(); // A brute-force way to ensure all JS is re-executed and styles are reset
    }
  };

  // Dynamically load html2canvas and jspdf from CDN
  useEffect(() => {
    const loadScript = (src: string, id: string, onload: () => void) => {
      if (document.getElementById(id)) {
        onload();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.id = id;
      script.onload = onload;
      document.head.appendChild(script);
    };

    loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'html2canvas-script', () => {
      console.log('html2canvas loaded');
    });
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'jspdf-script', () => {
      console.log('jspdf loaded');
    });
  }, []);

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="flex justify-end gap-4 mb-4 print:hidden"> {/* Hide buttons when printing */}
        <button
          onClick={handleDownloadPdf}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-md transition duration-200"
        >
          <Download className="w-5 h-5 mr-2" /> Download PDF
        </button>
        <button
          onClick={handlePrint}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-md transition duration-200"
        >
          <Printer className="w-5 h-5 mr-2" /> Print Invoice
        </button>
      </div>

      <div ref={invoiceRef} className="invoice-container bg-white shadow-lg rounded-lg p-8 max-w-3xl mx-auto border border-gray-200" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* Invoice Header */}
        <div className="flex justify-between items-start mb-8 border-b-2 border-gray-300 pb-4">
          <div>
            {/* Using a placeholder image for "Sardar Jewellers" logo as provided image is complex */}
            <img
              src="https://placehold.co/150x50/F8D76D/800000?text=Sardar+Jewellers+Logo"
              alt="Sardar Jewellers Logo"
              className="h-12 mb-2"
              onError={(e: any) => { e.target.onerror = null; e.target.src = 'https://placehold.co/150x50?text=Logo'; }}
            />
            <h1 className="text-3xl font-bold text-gray-900">Sardar Jewellers</h1>
            <p className="text-md text-gray-600">Meet All Your Needs</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold text-gray-800">INVOICE</h2>
            <p className="text-sm text-gray-700">Invoice No: <span className="font-semibold">{invoiceData.invoiceNumber}</span></p>
            <p className="text-sm text-gray-700">Date: <span className="font-semibold">{invoiceData.invoiceDate}</span></p>
            {/* Assuming Due Date is same as Invoice Date or not relevant for this billing */}
            <p className="text-sm text-gray-700">Due Date: <span className="font-semibold">{invoiceData.invoiceDate}</span></p>
          </div>
        </div>

        {/* Customer and Issuer Details */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-2">ISSUED TO:</h3>
            <p className="text-gray-800 font-medium">{invoiceData.customerDetails.name}</p>
            <p className="text-gray-600">{invoiceData.customerDetails.address || 'N/A'}</p>
            <p className="text-gray-600">Phone: {invoiceData.customerDetails.phone}</p>
            <p className="text-gray-600">Email: {invoiceData.customerDetails.email || 'N/A'}</p>
          </div>
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-2">PAY TO:</h3>
            <p className="text-gray-800 font-medium">Sardar Jewellers Account</p>
            <p className="text-gray-600">Bank: [Bank Name]</p> {/* Placeholder */}
            <p className="text-gray-600">A/C Name: Sardar Jewellers</p> {/* Placeholder */}
            <p className="text-gray-600">A/C No: [Account Number]</p> {/* Placeholder */}
          </div>
        </div>

        {/* Invoice Items Table */}
        <div className="mb-8">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="text-left py-2 px-4 text-sm font-semibold text-gray-700">DESCRIPTION</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-gray-700">UNIT PRICE</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-gray-700">QTY</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-gray-700">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.products.map((product) => (
                <tr key={product.id} className="border-b border-gray-200">
                  <td className="text-left py-2 px-4 text-sm text-gray-800">
                    <p className="font-medium">{product.itemName}</p>
                    <p className="text-xs text-gray-500">{`${product.materialType} (${product.purity}), Weight: ${product.weight}g`}</p>
                    <p className="text-xs text-gray-500">Making Charges: {formatCurrency(product.makingCharges)}/item</p>
                    {product.discount > 0 && <p className="text-xs text-gray-500">Discount: {product.discount}%</p>}
                    {product.tax > 0 && <p className="text-xs text-gray-500">Tax: {product.tax}%</p>}
                  </td>
                  <td className="text-right py-2 px-4 text-sm text-gray-800">{formatCurrency(product.unitPrice)}/g</td>
                  <td className="text-right py-2 px-4 text-sm text-gray-800">{product.quantity}</td>
                  <td className="text-right py-2 px-4 text-sm font-semibold text-gray-900">{formatCurrency(product.calculatedItemTotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Invoice Summary */}
        <div className="flex justify-end mb-8">
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-sm text-gray-700 mb-1">
              <span>Subtotal:</span>
              <span>{formatCurrency(invoiceData.summary.subtotal)}</span>
            </div>
            {/* The discount and tax are already factored into calculatedItemTotal and thus into subtotal/grandTotal */}
            {/* If you want to show them separately from original item prices, you need to adjust calculation.
                Currently, `totalDiscount` and `totalTax` in `invoiceData.summary` represent the *amount* of discount/tax applied to the whole. */}
            <div className="flex justify-between text-sm text-gray-700 mb-1">
              <span>Total Discount:</span>
              <span className="text-red-600">- {formatCurrency(invoiceData.summary.totalDiscount)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-700 mb-4">
              <span>Total Tax:</span>
              <span className="text-green-600">+ {formatCurrency(invoiceData.summary.totalTax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 border-t-2 border-gray-300 pt-2">
              <span>GRAND TOTAL:</span>
              <span>{formatCurrency(invoiceData.summary.grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-300 pt-4 flex justify-between items-end">
          <div>
            <p className="text-xl font-bold text-gray-800 mb-2">Thank you for your business!</p>
            <p className="text-xs text-gray-600">Current Gold 24K (per gram): {formatCurrency(invoiceData.liveRatesUsed.gold24K_per_gram)} ({invoiceData.liveRatesUsed.city})</p>
            <p className="text-xs text-gray-600">Current Silver (per kg): {formatCurrency(invoiceData.liveRatesUsed.silverKg)} ({invoiceData.liveRatesUsed.city})</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-700 mb-1">Authorized Signed</p>
            <div className="w-48 border-b border-gray-500 pb-1"></div> {/* Signature line */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDisplay;

