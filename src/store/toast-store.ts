import { create } from "zustand";

export type AppToast = {
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
};

type ToastStore = {
  current: (AppToast & { id: string }) | null;
  publish: (toast: AppToast) => void;
  dismiss: () => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  current: null,
  publish: (toast) =>
    set({
      current: {
        ...toast,
        id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
      },
    }),
  dismiss: () => set({ current: null }),
}));

export function toast(partial: AppToast) {
  useToastStore.getState().publish(partial);
}
