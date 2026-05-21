"use client";

import { useRef, useState } from "react";
import { ProposalForm, SubmitData } from "./proposal-form";
import Markdown from "react-markdown";

export const ProposalContainer = () => {
  const [loading, setLoading] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const proposalRef = useRef<HTMLDivElement>(null);
  const generatedAt = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleDownloadPdf = async () => {
    if (!proposalRef.current || !content) {
      return;
    }

    try {
      setDownloadingPdf(true);
      const html2pdf = (await import("html2pdf.js")).default;
      const pdfOptions = {
        margin: 12,
        filename: "generated-proposal.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"] },
      } as Record<string, unknown>;

      await html2pdf().set(pdfOptions).from(proposalRef.current).save();
    } catch (error) {
      console.error("Failed to download PDF", error);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleSubmit = async (data: SubmitData) => {
    console.log("Form submitted with data:", data);
    try {
      setLoading(true);
      const response = await fetch("/api/generate/proposal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to generate proposal");
      }
      setContent(result.content);
      console.log("Generated proposal:", result.content);
    } catch (error) {
      console.error("Failed to generate proposal", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <ProposalForm onSubmit={handleSubmit} loading={loading} />
      {content && (
        <>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className={`bg-slate-800 text-white px-4 py-2 rounded ${downloadingPdf ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-700"}`}
              disabled={downloadingPdf}
            >
              {downloadingPdf ? "Generating PDF..." : "Download PDF"}
            </button>
          </div>
          <div
            ref={proposalRef}
            className="pdf-export mt-4 p-6 border rounded bg-white text-black"
          >
            <header className="pdf-brand-header">
              <div>
                <p className="pdf-brand-name">Pixel Pioneers</p>
                <p className="pdf-brand-tagline">
                  Web Strategy, Design, and Development
                </p>
              </div>
              <div className="pdf-brand-meta">
                <p>Project Proposal</p>
                <p>{generatedAt}</p>
              </div>
            </header>

            <h2 className="text-lg font-bold">Generated Proposal</h2>
            <Markdown>{content}</Markdown>

            <footer className="pdf-brand-footer">
              <p>Pixel Pioneers</p>
              <p>hello@pixelpioneers.dev | +1 (111) 111-1234</p>
              <p>Confidential proposal document</p>
            </footer>
          </div>
        </>
      )}

      <style jsx global>{`
        .pdf-export {
          font-family: "Georgia", "Times New Roman", serif;
          line-height: 1.55;
          color: #111827;
        }

        .pdf-brand-header,
        .pdf-brand-footer {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          border-color: #cbd5e1;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .pdf-brand-header {
          border-bottom: 2px solid;
          padding-bottom: 0.9rem;
          margin-bottom: 1rem;
        }

        .pdf-brand-name {
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          margin: 0;
        }

        .pdf-brand-tagline {
          margin: 0.2rem 0 0;
          color: #475569;
          font-size: 0.9rem;
        }

        .pdf-brand-meta {
          text-align: right;
          font-size: 0.9rem;
          color: #334155;
        }

        .pdf-brand-meta p {
          margin: 0;
        }

        .pdf-brand-footer {
          border-top: 1px solid;
          margin-top: 1.6rem;
          padding-top: 0.8rem;
          font-size: 0.85rem;
          color: #475569;
          flex-wrap: wrap;
        }

        .pdf-brand-footer p {
          margin: 0;
        }

        .pdf-export h1,
        .pdf-export h2,
        .pdf-export h3,
        .pdf-export h4 {
          margin-top: 1.25rem;
          margin-bottom: 0.65rem;
          line-height: 1.25;
          page-break-after: avoid;
          break-after: avoid;
        }

        .pdf-export h1 {
          font-size: 1.7rem;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 0.35rem;
        }

        .pdf-export h2 {
          font-size: 1.3rem;
        }

        .pdf-export h3 {
          font-size: 1.1rem;
        }

        .pdf-export p,
        .pdf-export ul,
        .pdf-export ol,
        .pdf-export blockquote,
        .pdf-export pre,
        .pdf-export table {
          margin: 0.65rem 0;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .pdf-export ul,
        .pdf-export ol {
          padding-left: 1.25rem;
        }

        .pdf-export li + li {
          margin-top: 0.25rem;
        }

        .pdf-export blockquote {
          border-left: 4px solid #cbd5e1;
          padding-left: 0.75rem;
          color: #334155;
          font-style: italic;
        }

        .pdf-export code {
          font-family: "Consolas", "Courier New", monospace;
          background: #f3f4f6;
          padding: 0.1rem 0.25rem;
          border-radius: 4px;
          font-size: 0.92em;
        }

        .pdf-export pre {
          background: #0f172a;
          color: #e2e8f0;
          border-radius: 8px;
          padding: 0.85rem;
          overflow-x: auto;
        }

        .pdf-export pre code {
          background: transparent;
          padding: 0;
          color: inherit;
        }

        .pdf-export table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.95rem;
        }

        .pdf-export th,
        .pdf-export td {
          border: 1px solid #d1d5db;
          padding: 0.45rem;
          text-align: left;
          vertical-align: top;
        }

        .pdf-export thead th {
          background: #f3f4f6;
        }

        .pdf-export hr {
          border: 0;
          border-top: 1px solid #e5e7eb;
          margin: 1rem 0;
        }
      `}</style>
    </>
  );
};
