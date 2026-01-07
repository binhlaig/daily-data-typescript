// 'use client';

// import React from 'react';
// import dynamic from 'next/dynamic';
// import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
// import MyPdfDocument from '@/components/PrinttableComponent';


// const PdfPage = () => {
//     const title = 'Sample PDF';
//     const body = 'This is a PDF created using react-pdf in a Next.js project.';

//     return (
//         <div className="p-10 bg-gray-100 text-center">
//             <h1 className="text-2xl font-bold mb-6">PDF Demo</h1>


//             {/* Download Link */}
//             <PDFDownloadLink
//                 document={<MyPdfDocument title={title} body={body} />}
//                 fileName="sample.pdf"
//                 className="px-4 py-2 mr-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//             >
//                 {({ loading }) => (loading ? 'Loading PDF...' : 'Download PDF')}
//             </PDFDownloadLink>
//             {/* Preview PDF (optional) */}
//             <div className="mt-10">


//                 <PDFViewer width={1000} height={800}>
//                     <MyPdfDocument title={title} body={body} />
//                 </PDFViewer>
//             </div>
//         </div>
//     );
// };

// export default PdfPage;



'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import MyPdfDocument from '@/components/PrinttableComponent';

// Dynamically import PDFDownloadLink with no SSR
const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);



const PdfPage = () => {
  const title = 'Sample PDF';
  const body = 'This is content in the PDF.';

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">PDF Generator</h1>

      <PDFDownloadLink
        document={<MyPdfDocument title={title} body={body} />}
        fileName="example.pdf"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {({ loading }) => (loading ? 'Preparing PDF...' : 'Download PDF')}
      </PDFDownloadLink>
    </div>
  );
};

export default PdfPage;