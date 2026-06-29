import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function StarRating({
  value,
  size = 14,
  className,
  showValue = false,
}: {
  value: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}) {
  const rounded = Math.round(value);
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < rounded ? "fill-gold text-gold" : "text-sand"}
        />
      ))}
      {showValue && (
        <span className="ml-1 text-xs font-medium text-charcoal/60">
          {value.toFixed(1)}
        </span>
      )}
    </span>
  );
}
