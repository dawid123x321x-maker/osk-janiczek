"use client";

import "./globals.css";
import { ErrorView, type ErrorProps } from "@/components/error-view";

/** Replaces the whole document when the root layout itself fails. */
export default function GlobalError(props: ErrorProps) {
  return (
    <html lang="pl">
      <body className="grid min-h-dvh place-items-center bg-paper px-5">
        <title>Błąd | OSK Piotr Janiczek</title>
        <main className="w-full max-w-[720px]">
          <ErrorView {...props} />
        </main>
      </body>
    </html>
  );
}
