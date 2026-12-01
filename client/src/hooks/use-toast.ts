import * as React from 'react';
import type { ToastProps } from '@/components/ui/toast';

const TOAST_LIMIT = 3;
const TOAST_AUTO_DISMISS_MS = 4000;

export type ToasterToast = ToastProps;

type ToastInput = Omit<ToasterToast, 'id'>;

interface State {
  toasts: ToasterToast[];
}

let count = 0;
let memoryState: State = { toasts: [] };
const listeners = new Set<(state: State) => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
  for (const listener of listeners) {
    listener(memoryState);
  }
}

function dismissToast(toastId?: string) {
  if (toastId === undefined) {
    for (const timer of timers.values()) clearTimeout(timer);
    timers.clear();
    memoryState = { toasts: [] };
  } else {
    const timer = timers.get(toastId);
    if (timer) {
      clearTimeout(timer);
      timers.delete(toastId);
    }
    memoryState = {
      toasts: memoryState.toasts.filter((item) => item.id !== toastId),
    };
  }
  emit();
}

function toast(input: ToastInput) {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  const id = String(count);

  memoryState = {
    toasts: [{ ...input, id }, ...memoryState.toasts].slice(0, TOAST_LIMIT),
  };
  emit();

  const timer = setTimeout(() => {
    dismissToast(id);
  }, TOAST_AUTO_DISMISS_MS);
  timers.set(id, timer);

  return {
    id,
    dismiss: () => dismissToast(id),
  };
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.add(setState);
    setState(memoryState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss: dismissToast,
  };
}

export { toast, useToast };
