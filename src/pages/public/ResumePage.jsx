import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { FileText, Download, Eye } from 'lucide-react';

export const ResumePage = () => {
  const { resumePdf } = usePortfolio();

  const pdfUrl = resumePdf?.pdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
  const title = resumePdf?.title || 'Prashant Roy Architect Resume';
  const fileSize = resumePdf?.fileSize || '2.4 MB';
  const updatedAt = resumePdf?.updatedAt || '2025-06-15';

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-4xl text-center space-y-12">
        {/* Section Header */}
        <div className="border-b border-studio-border pb-8 mb-12 text-left">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            05 / CURRICULUM VITAE
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            Architect Resume
          </h1>
          <p className="text-sm font-sans font-light text-studio-subtext mt-3">
            Official curriculum vitae, technical capabilities, and professional credentials.
          </p>
        </div>

        {/* Premium PDF Card */}
        <div className="bg-studio-secondaryBg border border-studio-border p-10 sm:p-14 rounded-[20px] shadow-soft hover:shadow-soft-hover transition-all duration-300 hover:-translate-y-1 space-y-8 max-w-2xl mx-auto">
          {/* Gold Accent Icon Badge */}
          <div className="w-20 h-20 rounded-[16px] bg-studio-accent/10 border border-studio-accent/30 flex items-center justify-center mx-auto text-studio-accent shadow-sm">
            <FileText className="w-9 h-9 text-studio-accent" />
          </div>

          {/* Title & Metadata Hierarchy */}
          <div className="space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-normal text-studio-text tracking-tight">
              {title}
            </h2>
            <p className="text-xs font-sans text-studio-subtext font-light tracking-wide">
              File Size: {fileSize} • Last Updated: {updatedAt}
            </p>
          </div>

          {/* Two Action Buttons: View Resume & Download Resume */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.open(pdfUrl, '_blank', 'noopener,noreferrer')}
              className="min-w-[170px] shadow-sm hover:shadow-md transition-all !bg-studio-text !text-studio-bg border-studio-text hover:!bg-studio-accent hover:!text-white hover:border-studio-accent"
            >
              <Eye className="w-4 h-4 mr-2" />
              <span>View Resume</span>
            </Button>

            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" download>
              <Button
                variant="secondary"
                size="lg"
                className="min-w-[170px] !bg-studio-card !text-studio-text border-studio-border hover:!bg-studio-secondaryBg"
              >
                <Download className="w-4 h-4 mr-2" />
                <span>Download Resume</span>
              </Button>
            </a>
          </div>
        </div>

        {/* Built-in PDF Viewer Container */}
        <div className="mt-12 bg-studio-secondaryBg border border-studio-border rounded-[20px] p-4 sm:p-6 shadow-soft">
          <div className="aspect-[4/3] w-full bg-studio-card rounded-[14px] overflow-hidden border border-studio-border">
            <iframe
              src={pdfUrl}
              title="Architect Resume Viewer"
              className="w-full h-full border-none"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};
