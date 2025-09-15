export interface PriorityBadgeProps {
  label: string;
  color: string;
}

export default function PriorityBadge({ label, color }: PriorityBadgeProps) {
  return (
    <span
      className="flex items-center gap-1 text-xs font-semibold"
      style={{ color }}
      aria-label={`Priority: ${label}`}
    >
      <span
        role="img"
        aria-hidden="true"
        style={{
          display: "inline-block",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: color,
          marginRight: 4,
        }}
      />
      {label}
    </span>
  );
}
