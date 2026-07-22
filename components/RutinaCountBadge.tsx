interface RutinaCountBadgeProps {
  count: number;
  pulse?: boolean;
  className?: string;
}

export default function RutinaCountBadge({
  count,
  pulse = false,
  className = "",
}: RutinaCountBadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      className={`min-w-[18px] h-[18px] px-1 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm transition-transform ${
        pulse ? "animate-pulse scale-125 ring-2 ring-primary/40" : ""
      } ${className}`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
