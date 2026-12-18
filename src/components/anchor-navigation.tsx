"use client";
import { useEffect } from "react";
export function AnchorNavigation() {
  useEffect(() => {
    function reveal() { if (!location.hash) return; let target: HTMLElement | null = null; try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; } if (!target) return; for (let parent = target.parentElement; parent; parent = parent.parentElement) if (parent instanceof HTMLDetailsElement) parent.open = true; const destination = target; requestAnimationFrame(() => { destination.scrollIntoView({ block: "start", behavior: "instant" }); if (!destination.matches("a,button,input,select,textarea,summary,[tabindex]")) destination.tabIndex = -1; destination.focus({ preventScroll: true }); }); }
    queueMicrotask(reveal); window.addEventListener("hashchange", reveal); window.addEventListener("popstate", reveal); return () => { window.removeEventListener("hashchange", reveal); window.removeEventListener("popstate", reveal); };
  }, []);
  return null;
}
