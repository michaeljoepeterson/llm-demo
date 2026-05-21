"use client";

import { useState } from "react";
import { ProposalForm, SubmitData } from "./proposal-form";
import Markdown from "react-markdown";

export const ProposalContainer = () => {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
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
        <div className="mt-4 p-4 border rounded">
          <h2 className="text-lg font-bold">Generated Proposal</h2>
          <Markdown>{content}</Markdown>
        </div>
      )}
    </>
  );
};
