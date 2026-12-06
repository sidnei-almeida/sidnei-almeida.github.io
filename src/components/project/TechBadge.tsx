type TechBadgeProps = {
  label: string;
};

export function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="inline-flex rounded-[2px] border border-line px-2 py-0.5 text-[12px] text-ink-label">
      {label}
    </span>
  );
}
