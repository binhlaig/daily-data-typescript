'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import MyPdfDocument from '@/components/PrinttableComponent';


const PdfPage = () => {
    const title = 'Sample PDF';
    const body = 'This is content in the PDF.このPDFには日本語のテキストも含まれています。';

    const PDFViewer = dynamic(
        () => import('@react-pdf/renderer').then((mod) => mod.PDFViewer),
        { ssr: false }
      );

    return (
        <div className="p-10 bg-gray-100 text-center">
            <h1 className="text-2xl font-bold mb-6">PDF Demo</h1>


          
            {/* Preview PDF (optional) */}
            <div className="mt-10 font-bold">


                <PDFViewer width={1000} height={800}>
                    <MyPdfDocument title={title} body={body} />
                </PDFViewer>
            </div>
        </div>
    );
};

export default PdfPage;