"use client";

import { useRef, useState } from "react";
import { ProposalForm, SubmitData } from "./proposal-form";
import Markdown from "react-markdown";

export const ProposalContainer = () => {
  const [loading, setLoading] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const proposalRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    if (!proposalRef.current || !content) {
      return;
    }

    try {
      setDownloadingPdf(true);
      const html2pdf = (await import("html2pdf.js")).default;

      await html2pdf()
        .set({
          margin: 12,
          filename: "generated-proposal.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          //   pagebreak: { mode: ["css", "legacy"] },
        })
        .from(proposalRef.current)
        .save();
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
            className="mt-4 p-4 border rounded bg-white text-black"
          >
            <h2 className="text-lg font-bold">Generated Proposal</h2>
            <Markdown>{content}</Markdown>
          </div>
        </>
      )}
    </>
  );
};
