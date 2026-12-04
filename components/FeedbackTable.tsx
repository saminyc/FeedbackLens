
import type { Feedback } from "@/types/feedback";

// Define the data this component receives.
interface FeedbackTableProps {
  feedback: Feedback[];
}

export default function FeedbackTable({
  feedback,
}: FeedbackTableProps) {

  // Early return:
  // Do not render the table if the array is empty.
  if (feedback.length === 0) {
    return null;
  }

  // slice() creates a new array containing
  // only the first 10 feedback entries.
  const preview = feedback.slice(0, 10);

  return (
    <section className="rounded-xl border
      border-slate-800 bg-slate-900 p-6">

      <h2 className="text-xl font-semibold">
        Feedback Preview
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Showing {preview.length} of {feedback.length} entries
      </p>

      <div className="mt-6 overflow-x-auto">

        <table className="w-full text-left text-sm">

          <thead className="border-b border-slate-700
            text-slate-400">

            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Customer Feedback</th>
            </tr>

          </thead>

          <tbody>

            {/* map() converts every feedback object
                into a React table row. */}

            {preview.map((item) => (

              // React uses key to identify each row
              // when the displayed list changes.
              <tr
                key={item.id}
                className="border-b border-slate-800
                hover:bg-slate-800/50"
              >

                <td className="px-4 py-4 text-slate-400">
                  {item.id}
                </td>

                <td className="px-4 py-4 break-words">
                  {item.feedback}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}

