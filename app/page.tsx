
export default function Home() {

  // TypeScript: ": string" means this variable
  // must contain a string (text).
  const appName: string = "FeedbackLens";

  const description: string =
    "Turn customer feedback into actionable insights.";

  // TypeScript: ": number" only allows numeric values.
  const totalFeedback: number = 0;

  // Return the UI that will appear in the browser.
  // This HTML-like syntax is called JSX.
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      {/* Application heading */}
      <h1 className="text-4xl font-bold">
        {appName}
      </h1>

      {/* Curly braces let us display JavaScript variables */}
      <p className="mt-3 text-slate-400">
        {description}
      </p>

      {/* Dashboard card */}
      <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6 max-w-sm">

        <p className="text-slate-400">
          Total Feedback
        </p>

        <h2 className="mt-2 text-4xl font-bold">
          {totalFeedback}
        </h2>

      </div>

      {/* We will implement the button functionality next */}
      <button className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 font-medium hover:bg-indigo-500">
        Upload CSV
      </button>

    </main>
  );
}
