export function InlineGrowthLine({ color = "#C8102E", className = "" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 60" className={className} preserveAspectRatio="none">
      <polyline
        points="0,55 20,50 40,45 60,38 80,30 100,22 120,18 140,12 160,8 180,5 200,2"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
}
