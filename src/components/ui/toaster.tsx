import * as ToastPrimitive from "@radix-ui/react-toast";
import { X } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useToastStore } from "@/store/toast-store";

export function Toaster() {
  const current = useToastStore((s) => s.current);
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    if (!current) return;
    const t = globalThis.setTimeout(() => dismiss(), current.variant === "destructive" ? 5200 : 4200);
    return () => globalThis.clearTimeout(t);
  }, [current, dismiss]);

  return (
    <ToastPrimitive.Provider duration={4200} swipeDirection="right">
      <ToastPrimitive.Root
        open={Boolean(current)}
        onOpenChange={(open) => {
          if (!open) dismiss();
        }}
        className={cn(
          "group pointer-events-auto relative flex w-[min(100vw-2rem,380px)] items-start gap-3 overflow-hidden rounded-lg border bg-card p-4 pr-10 text-card-foreground shadow-lg transition-all data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[state=open]:animate-slide-up data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
          current?.variant === "destructive" &&
            "border-destructive/40 bg-destructive/10 text-destructive-foreground dark:bg-destructive/14",
          current?.variant === "success" &&
            "border-success/35 bg-success/10 text-success-foreground dark:bg-success/14",
        )}
      >
        <div className="grid gap-1">
          {current?.title ? (
            <ToastPrimitive.Title className="text-sm font-semibold leading-tight">
              {current.title}
            </ToastPrimitive.Title>
          ) : null}
          {current?.description ? (
            <ToastPrimitive.Description className="text-sm text-muted-foreground">
              {current.description}
            </ToastPrimitive.Description>
          ) : null}
        </div>
        <ToastPrimitive.Close asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
            aria-label="Fechar notificação"
          >
            <X />
          </Button>
        </ToastPrimitive.Close>
      </ToastPrimitive.Root>
      <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-3 p-4 sm:bottom-4 sm:right-4 sm:flex-col md:max-w-[420px]" />
    </ToastPrimitive.Provider>
  );
}
