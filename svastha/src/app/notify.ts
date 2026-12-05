/**
 * Toasts and screen-reader announcements. Every toast is also announced through the polite live region,
 * so the toast container itself is not a live region (no double announcements).
 */
import { create } from 'zustand';

export type Toast = { id: number; text: string; icon?: string; action?: { label: string; run: () => void } };

type NotifyState = {
  toasts: Toast[];
  message: string;
  push: (t: Omit<Toast, 'id'>) => void;
  dismiss: (id: number) => void;
  announce: (message: string) => void;
};

let next = 1;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

export const useNotify = create<NotifyState>()((set, get) => ({
  toasts: [],
  message: '',
  push: (t) => {
    const id = next++;
    set({ toasts: [...get().toasts.slice(-2), { ...t, id }] });
    get().announce(t.text);
    timers.set(id, setTimeout(() => get().dismiss(id), t.action ? 9000 : 5000));
  },
  dismiss: (id) => {
    clearTimeout(timers.get(id));
    timers.delete(id);
    set({ toasts: get().toasts.filter((x) => x.id !== id) });
  },
  announce: (message) => {
    // Clear first so that the same sentence twice in a row is still read out.
    set({ message: '' });
    setTimeout(() => set({ message }), 60);
  },
}));

export const toast = (t: Omit<Toast, 'id'>) => useNotify.getState().push(t);
export const announce = (message: string) => useNotify.getState().announce(message);
