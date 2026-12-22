"use client";

import { ErrorView, type ErrorProps } from "@/components/error-view";

export default function RootError(props: ErrorProps) {
  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-5 py-24">
      <div className="w-full max-w-[720px]">
        <ErrorView {...props} />
      </div>
    </main>
  );
}
