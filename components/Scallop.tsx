/** The wavy scallop divider used between sections. */
export default function Scallop({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      fill="currentColor"
    >
      <path d="M0 60V20c80 26 160 26 240 0s160-26 240 0 160 26 240 0 160-26 240 0 160 26 240 0 160-26 240 0V60z" />
    </svg>
  );
}
