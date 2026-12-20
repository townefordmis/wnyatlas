"use client";
import { useEffect } from "react";
export function AnchorNavigation() {
  useEffect(() => {
    function reveal() {
      if (!location.hash) return;
      let target: HTMLElement | null;
      try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
      catch { return; }
      if (!target) return;
      for (let parent: HTMLElement | null = target; parent; parent = parent.parentElement) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
      }
      const anchor = target;
      const destination = target.querySelector<HTMLElement>(":scope > h1, :scope > h2, :scope > h3, :scope > h4") ?? target;
      requestAnimationFrame(() => {
        anchor.scrollIntoView({ block: "start", behavior: "instant" });
        if (!destination.matches("a,button,input,select,textarea,summary,[tabindex]")) destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
      });
    }
    queueMicrotask(reveal); window.addEventListener("hashchange", reveal); window.addEventListener("popstate", reveal); return () => { window.removeEventListener("hashchange", reveal); window.removeEventListener("popstate", reveal); };
  }, []);
  return null;
}
