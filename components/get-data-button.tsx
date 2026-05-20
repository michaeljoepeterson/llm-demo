"use client";

import { useState } from "react";

export const GetDataButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState<string | null>(null);

  const handleClick = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/sample");
      const data = (await response.json()) as {
        content?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Request failed");
      }

      setContent(data.content ?? "");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setContent(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isLoading ? "Loading..." : "Get Data"}
      </button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {content ? (
        <p className="text-sm text-zinc-700 dark:text-zinc-200">{content}</p>
      ) : null}
    </div>
  );
};
