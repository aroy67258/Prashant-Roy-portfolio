import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { FileText, Download, Eye, FileX } from 'lucide-react';

export const PortfolioPdfPage = () => {
  const { portfolioPdfs } = usePortfolio();
  const [selectedPreviewPdf, setSelectedPreviewPdf] = useState(null);

  const hasPdfs = portfolioPdfs && portfolioPdfs.length > 0;

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-6xl space-y-12">
        {/* Section Header */}
        <div className="border-b border-studio-border pb-8 mb-12 text-left">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            PORTFOLIO DOCUMENTATION
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            Portfolio Documents
          </h1>
          <p className="text-sm font-sans font-light text-studio-subtext mt-3">
            Explore and download official studio portfolio publications, technical detailings, and selected monographs.
          </p>
        </div>

        {hasPdfs ? (
          /* Responsive Grid of Portfolio PDF Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioPdfs.map((pdf) => (
              <div 
                key={pdf.id}
                className="bg-studio-secondaryBg border border-studio-border p-8 rounded-[24px] shadow-soft hover:shadow-soft-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="w-14 h-14 rounded-[16px] bg-studio-accent/10 border border-studio-accent/30 flex items-center justify-center text-studio-accent">
                    <FileText className="w-7 h-7 text-studio-accent" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-heading text-xl font-normal text-studio-text tracking-tight leading-snug">
                      {pdf.title}
                    </h2>
                    <div className="text-xs font-sans text-studio-subtext font-light tracking-wide space-y-0.5 font-mono">
                      <p>File Size: {pdf.fileSize || '1.0 MB'}</p>
                      <p>Uploaded: {pdf.updatedAt}</p>
                    </div>
                  </div>
                </div>

                {/* Preview & Download Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-studio-border">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedPreviewPdf(pdf)}
                    className="flex-1 !bg-studio-card !text-studio-text border-studio-border hover:!bg-studio-secondaryBg"
                  >
                    <Eye className="w-4 h-4 mr-1.5" />
                    <span>Preview</span>
                  </Button>

                  <a 
                    href={pdf.pdfUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full shadow-sm hover:shadow-md transition-all !bg-studio-text !text-studio-bg border-studio-text hover:!bg-studio-accent hover:!text-white hover:border-studio-accent"
                    >
                      <Download className="w-4 h-4 mr-1.5" />
                      <span>Download</span>
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State Card */
          <div className="bg-studio-secondaryBg border border-studio-border p-14 rounded-[24px] max-w-xl mx-auto space-y-4 text-center">
            <div className="w-16 h-16 rounded-[16px] bg-studio-border flex items-center justify-center mx-auto text-studio-subtext">
              <FileX className="w-8 h-8" />
            </div>
            <h2 className="font-heading text-2xl font-normal text-studio-text">
              No Portfolio PDFs Available
            </h2>
            <p className="text-xs font-sans text-studio-subtext max-w-md mx-auto">
              Portfolio PDF documents are currently being updated by the studio. Please check back shortly.
            </p>
          </div>
        )}
      </Container>

      {/* Built-in PDF Preview Modal */}
      {selectedPreviewPdf && (
        <Modal
          isOpen={Boolean(selectedPreviewPdf)}
          onClose={() => setSelectedPreviewPdf(null)}
          title={selectedPreviewPdf.title}
          maxWidth="max-w-6xl"
        >
          <div className="h-[80vh] w-full bg-studio-bg rounded-[16px] overflow-hidden border border-studio-border">
            <iframe
              src={selectedPreviewPdf.pdfUrl}
              title={selectedPreviewPdf.title}
              className="w-full h-full border-none"
            />
          </div>
        </Modal>
      )}
    </div>
  );
};
