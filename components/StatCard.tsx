

// Define the properties required by a statistic card.

interface StatCardProps {
  title: string;

  // Union type: value can be a number OR a string.
  value: number | string;

  // The question mark makes this property optional.
  description?: string;
}

export default function StatCard({
  title,
  value,
  description,
}: StatCardProps) {

  return (
    <div className="rounded-xl border border-slate-800
      bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold">
        {value}
      </h2>

      {/* Only display the description when provided. */}
      {description && (
        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      )}

    </div>
  );
}
