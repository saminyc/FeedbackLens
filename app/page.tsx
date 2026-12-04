
"use client";

import { useState } from "react";

// Import our custom React components.
import FileUpload from "@/components/FileUpload";
import FeedbackTable from "@/components/FeedbackTable";
import StatCard from "@/components/StatCard";

// Import our TypeScript interface.
import type { Feedback } from "@/types/feedback";

export default function Home() {

  // This state stores the uploaded customer feedback.
  //
  // Feedback[] means an array of Feedback objects.
  // [] means the initial array is empty.
  const [feedback, setFeedback] =
    useState<Feedback[]>([]);

  // This callback receives data from FileUpload.
  //
  // When the child component finishes parsing a CSV,
  // it calls this function with the parsed data.
  const handleUpload = (data: Feedback[]): void => {
    setFeedback(data);
  };

  // Derived values:
  // These are calculated from existing state.
  // They do not need their own useState.
  const totalFeedback: number = feedback.length;

  const hasFeedback: boolean = totalFeedback > 0;

  return (
    <main className="min-h-screen bg-slate-950
      text-white">

      <div className="mx-auto max-w-6xl
        px-6 py-12 space-y-8">

        {/* Application header */}
        <header>

          <h1 className="text-4xl font-bold
            tracking-tight">

            Feedback<span className="text-indigo-400">
              Lens
            </span>

          </h1>

          <p className="mt-3 text-slate-400">
            Turn customer feedback into actionable insights.
          </p>

        </header>

        {/* Pass a callback function to the child. */}
        <FileUpload onUpload={handleUpload} />

        {/* Statistics dashboard */}
        <section className="grid grid-cols-1
          gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <StatCard
            title="Total Feedback"
            value={totalFeedback}
            description="Customer responses uploaded"
          />

          <StatCard
            title="Upload Status"
            value={hasFeedback ? "Ready" : "Waiting"}
            description="CSV validation status"
          />

          <StatCard
            title="AI Analysis"
            value="Pending"
            description="Sentiment and theme analysis"
          />

        </section>

        {/* Send our current state to FeedbackTable. */}
        <FeedbackTable feedback={feedback} />

        {/* Show the analysis button only when
            feedback has been successfully uploaded. */}
        {hasFeedback && (

          <section className="space-y-2">

            {/* We enable this button after implementing
                our backend and OpenAI integration. */}
            <button
              type="button"
              disabled
              className="w-full rounded-lg bg-indigo-600
              px-6 py-4 font-semibold
              disabled:cursor-not-allowed
              disabled:opacity-50"
            >
              Analyze Feedback
            </button>

            <p className="text-center text-xs
              text-slate-500">
              AI analysis will be available in a later phase.
            </p>

          </section>

        )}

      </div>

    </main>
  );
}
