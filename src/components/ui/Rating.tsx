import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value = 5,
  className,
  size = "sm",
  tone = "gold",
}: {
  value?: number;
  className?: string;
  size?: "sm" | "md";
  tone?: "gold" | "brand";
}) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            size === "sm" ? "size-4" : "size-5",
            index < Math.round(value)
              ? tone === "gold"
                ? "fill-amber-400 text-amber-400"
                : "fill-brand-500 text-brand-500"
              : "fill-ink-200 text-ink-200",
          )}
        />
      ))}
    </div>
  );
}
