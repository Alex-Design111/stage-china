import { useEffect, useRef } from "react";

// Isolate each dialog from its siblings, including navigation and footer links.
export function useDialogFocus(open = true) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = ref.current;
    if (!open || !panel) return;
    const previous = document.activeElement;
    const hidden: HTMLElement[] = [];
    for (let node: HTMLElement | null = panel; node && node !== document.body; node = node.parentElement) {
      for (const sibling of Array.from(node.parentElement?.children ?? [])) {
        if (sibling instanceof HTMLElement && sibling !== node && !sibling.inert) {
          hidden.push(sibling);
          sibling.inert = true;
        }
      }
    }
    panel.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      hidden.forEach(node => { node.inert = false; });
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open]);
  return ref;
}
