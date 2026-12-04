
// An interface defines the structure of an object.
// Every Feedback object must follow this structure.

export interface Feedback {
  id: number;
  feedback: string;
}

// This interface describes the expected columns
// inside the uploaded CSV file.

export interface CSVRow {
  feedback: string;
}

// A union type allows only specific values.
// We will use this when integrating AI.

export type Sentiment =
  | "positive"
  | "negative"
  | "neutral";

// Extending an interface means inheriting its properties (id, feedback)
// while adding additional properties as below (sentiment, category, summary)

export interface AnalyzedFeedback extends Feedback {
  sentiment: Sentiment;
  category: string;
  summary: string;
}