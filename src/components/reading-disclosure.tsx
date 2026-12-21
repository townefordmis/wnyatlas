import type { ReactNode } from "react";

export function ReadingDisclosure({ enabled, id, className, label, children }: {
  enabled: boolean; id: string; className: string; label: string; children: ReactNode;
}) {
  if (!enabled) return <>{children}</>;
  return <details id={id} className={className}><summary>{label}</summary>{children}</details>;
}
