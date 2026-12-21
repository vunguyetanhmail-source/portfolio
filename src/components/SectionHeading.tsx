import type { ReactNode } from 'react';
export function SectionHeading({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{children}</h2></div>;
}
