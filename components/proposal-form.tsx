"use client";

import { useState } from "react";

export interface SubmitData {
  businessName: string;
  targetDate: string;
  services: string;
}

export const ProposalForm = ({
  onSubmit,
  loading = false,
}: {
  onSubmit: (data: SubmitData) => void;
  loading?: boolean;
}) => {
  const [businessName, setBusinessName] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [services, setServices] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend or an API
    console.log("Business Name:", businessName);
    console.log("Target Date:", targetDate);
    console.log("Services:", services);
    onSubmit({ businessName, targetDate, services });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-md mx-auto"
    >
      <input
        type="text"
        placeholder="Business Name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <input
        type="date"
        placeholder="Target Date"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <input
        type="text"
        placeholder="Services"
        value={services}
        onChange={(e) => setServices(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button
        type="submit"
        className={`bg-blue-500 text-white p-2 rounded ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        disabled={loading}
      >
        Submit
      </button>
    </form>
  );
};
