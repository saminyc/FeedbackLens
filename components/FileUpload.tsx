

"use client";

// Import React hooks and TypeScript types.
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

import Papa from "papaparse";
import type { Feedback, CSVRow } from "@/types/feedback";

// Props are values passed from a parent component
// to a child component.
//
// This interface defines the props our component accepts.
interface FileUploadProps {
  onUpload: (data: Feedback[]) => void;
}

// We destructure onUpload from the props object.
export default function FileUpload({
  onUpload,
}: FileUploadProps) {

  // useState stores information that can change.
  // <string> tells TypeScript what type of data to expect.
  const [fileName, setFileName] = useState<string>("");

  const [error, setError] = useState<string>("");

  const [isLoading, setIsLoading] =
    useState<boolean>(false);

  // useRef gives us direct access to an HTML element.
  //
  // The input element does not exist before rendering,
  // so its initial value is null.
  const fileInputRef =
    useRef<HTMLInputElement>(null);

  // Constants for limiting uploaded data.
  const MAX_FILE_SIZE = 2 * 1024 * 1024;
  const MAX_ROWS = 500;

  // This function executes when a user selects a file.
  //
  // ChangeEvent<HTMLInputElement> tells TypeScript
  // that the event came from an HTML input element.
  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ): void => {

    // ?. is optional chaining.
    // It avoids errors if files is null.
    const file = event.target.files?.[0];

    // Stop if the user did not select a file.
    if (!file) return;

    // Clear previous upload information.
    setError("");
    setFileName("");
    onUpload([]);

    // Validate the file extension.
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please upload a valid CSV file.");
      event.target.value = "";
      return;
    }

    // Prevent excessively large uploads.
    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 2 MB.");
      event.target.value = "";
      return;
    }

    setIsLoading(true);

    // Papa Parse converts CSV rows into objects.
    //
    // <CSVRow> tells TypeScript the expected
    // structure of each parsed row.
    Papa.parse<CSVRow>(file, {

      delimiter: ",",

      // Use the first CSV row as column names.
      header: true,

      // Ignore empty rows and whitespace-only lines.
      skipEmptyLines: "greedy",

      // Normalize column names.
      // " Feedback " becomes "feedback".
      transformHeader: (header) =>
        header.trim().toLowerCase(),

      // This callback runs when parsing finishes.
      complete: (results) => {

        // Check for malformed CSV data.
        if (results.errors.length > 0) {
          setError("The CSV file contains invalid rows.");
          setIsLoading(false);
          return;
        }

        // Validate that the feedback column exists.
        if (!results.meta.fields?.includes("feedback")) {
          setError(
            'CSV must contain a column named "feedback".'
          );
          setIsLoading(false);
          return;
        }

        // filter() removes invalid or empty feedback.
        //
        // map() converts each CSV row into our
        // Feedback interface structure.
        const parsedFeedback: Feedback[] = results.data
          .filter(
            (row) =>
              typeof row.feedback === "string" &&
              row.feedback.trim().length > 0
          )
          .map((row, index) => ({
            id: index + 1,
            feedback: row.feedback.trim(),
          }));

        if (parsedFeedback.length === 0) {
          setError("No customer feedback was found.");
          setIsLoading(false);
          return;
        }

        if (parsedFeedback.length > MAX_ROWS) {
          setError("Please upload a maximum of 500 rows.");
          setIsLoading(false);
          return;
        }

        // Update the uploaded filename.
        setFileName(file.name);

        // Send parsed data to the parent component.
        onUpload(parsedFeedback);

        setIsLoading(false);
      },

      // Handle file reading errors.
      error: (parseError) => {
        setError(parseError.message);
        setIsLoading(false);
      },
    });

    // Reset the input so the same file can be
    // selected again if needed.
    event.target.value = "";
  };

  // Clear the uploaded file and parent data.
  const handleRemove = (): void => {
    setFileName("");
    setError("");
    onUpload([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section className="space-y-4">

      {/* CSV upload container */}
      <div className="rounded-xl border-2 border-dashed
        border-slate-700 bg-slate-900 p-10 text-center">

        <h2 className="text-xl font-semibold">
          Upload customer feedback
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          CSV files only. Maximum 2 MB and 500 entries.
        </p>

        {/* Hidden native file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="hidden"
          disabled={isLoading}
        />

        {/* Trigger the hidden input programmatically */}
        <button
          type="button"
          disabled={isLoading}
          onClick={() => fileInputRef.current?.click()}
          className="mt-6 rounded-lg bg-indigo-600
          px-6 py-3 font-medium hover:bg-indigo-500
          disabled:cursor-not-allowed disabled:opacity-50"
        >
          {/* Ternary operator: condition ? true : false */}
          {isLoading ? "Processing..." : "Choose CSV file"}
        </button>

      </div>

      {/* Conditional rendering:
          Display this section only if fileName exists. */}
      {fileName && (
        <div className="flex items-center justify-between
          rounded-lg border border-slate-800
          bg-slate-900 p-4">

          <div>
            <p className="font-medium">{fileName}</p>

            <p className="text-sm text-green-400">
              File uploaded successfully
            </p>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="text-sm text-red-400
            hover:text-red-300"
          >
            Remove
          </button>

        </div>
      )}

      {/* Display validation errors only when necessary. */}
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-900
          bg-red-950/50 p-4 text-sm text-red-400"
        >
          {error}
        </p>
      )}

    </section>
  );
}
