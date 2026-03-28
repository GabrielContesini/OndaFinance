import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/cn";

const cardVariants = cva(
  "rounded-[var(--radius-surface)] border border-border/80 bg-card text-card-foreground shadow-sm transition-shadow duration-200",
  {
    variants: {
      tone: {
        default: "shadow-black/5 dark:shadow-none",
        elevated: "shadow-md shadow-black/10 dark:border-border dark:shadow-inner",
        ghost: "border-transparent bg-transparent shadow-none",
      },
      padding: {
        md: "p-6",
        lg: "p-7",
        sm: "p-4",
      },
    },
    defaultVariants: {
      tone: "default",
      padding: "md",
    },
  },
);

export type CardProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants>;

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, tone, padding, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ tone, padding, className }))} {...props} />
  ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "font-display text-lg font-semibold leading-tight tracking-tight",
        className,
      )}
      {...props}
    />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("pt-4", className)} {...props} />
  ),
);
CardContent.displayName = "CardContent";

export { Card, cardVariants, CardContent, CardDescription, CardHeader, CardTitle };
