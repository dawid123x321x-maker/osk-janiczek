import type { Metadata } from "next";

export const metadata: Metadata = { title: "Egzamin próbny", robots: { index: false } };
export const instant = false;

export default function ExamLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 bg-paper">{children}</div>;
}
