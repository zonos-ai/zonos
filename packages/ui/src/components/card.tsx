import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";

export const cardVariants = {
  default:
    "overflow-hidden rounded-[20px] border border-solid border-border bg-linear-to-br from-card to-background text-card-foreground",
};

export function Card({ className, ...props }: ComponentProps<"article">) {
  return <article {...props} className={cn(cardVariants.default, className)} />;
}
export function CardHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      {...props}
      className={cn(
        "flex min-w-0 flex-col gap-1 px-5 pt-5 sm:px-6 sm:pt-6",
        className,
      )}
    />
  );
}
export function CardTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={cn("text-base font-semibold tracking-tight", className)}
    />
  );
}
export function CardMedia({
  className,
  fade = false,
  ...props
}: ComponentProps<"div"> & { fade?: boolean }) {
  return (
    <div
      {...props}
      className={cn(
        "relative shrink-0 overflow-hidden [&>img]:block [&>img]:size-full [&>img]:object-cover",
        fade &&
          "[&>img]:[mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]",
        className,
      )}
    />
  );
}
export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div {...props} className={cn("flex min-w-0 flex-col p-6", className)} />
  );
}
export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex items-center justify-end gap-2 border-0 border-t border-solid border-border pt-[18px]",
        className,
      )}
    />
  );
}
