import { useState } from "react";

interface FilterOption {
  label: string;
  value: "all" | "today" | "week" | "custom";
}

interface FilterBarProps {
  filter: FilterOption["value"];
  setFilter: (v: FilterOption["value"]) => void;
  customRange: { from: string; to: string };
  setCustomRange: (r: { from: string; to: string }) => void;
}

const FILTERS: FilterOption[] = [
  { label: "All Tasks", value: "all" },
  { label: "Today", value: "today" },
  { label: "This Week", value: "week" },
  { label: "Custom Range", value: "custom" },
];

export default function FilterBar({
  filter,
  setFilter,
  customRange,
  setCustomRange,
}: FilterBarProps) {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(filter === "custom");

  const handleFilterChange = (value: FilterOption["value"]) => {
    setFilter(value);
    setShowDatePicker(value === "custom");
  };

  return (
    <div
      className="flex flex-col md:flex-row items-center gap-4 mb-4"
      role="region"
      aria-label="Task date filters"
    >
      <div
        className="flex gap-2"
        role="radiogroup"
        aria-label="Date range filters"
        onKeyDown={(e) => {
          const currentIndex = FILTERS.findIndex((f) => f.value === filter);
          if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            const next = (currentIndex + 1) % FILTERS.length;
            handleFilterChange(FILTERS[next].value);
          } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            const prev = (currentIndex - 1 + FILTERS.length) % FILTERS.length;
            handleFilterChange(FILTERS[prev].value);
          }
        }}
      >
        {FILTERS.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              role="radio"
              aria-checked={active}
              className={`px-3 py-1 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 ${
                active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700"
              }`}
              aria-label={f.label}
              onClick={() => handleFilterChange(f.value)}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      {showDatePicker && (
        <div className="flex gap-2 items-center" aria-label="Custom date range picker">
          <label htmlFor="from-date" className="text-sm">
            From:
          </label>
          <input
            id="from-date"
            type="date"
            value={customRange.from}
            onChange={(e) => setCustomRange({ ...customRange, from: e.target.value })}
            className="border rounded px-2 py-1"
          />
          <label htmlFor="to-date" className="text-sm">
            To:
          </label>
          <input
            id="to-date"
            type="date"
            value={customRange.to}
            onChange={(e) => setCustomRange({ ...customRange, to: e.target.value })}
            className="border rounded px-2 py-1"
          />
        </div>
      )}
    </div>
  );
}
