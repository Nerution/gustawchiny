export default function Chili({ heat, className = "" }: { heat: number; className?: string }) {
  if (heat === 0) return <span className={`text-[13px] font-bold text-jade ${className}`}>0 🌶️</span>;
  return (
    <span className={`text-[13px] tracking-[1px] ${className}`} aria-label={`${heat}/5`}>
      {"🌶️".repeat(heat)}
      <span className="opacity-20">{"🌶️".repeat(5 - heat)}</span>
    </span>
  );
}
