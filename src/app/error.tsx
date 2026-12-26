"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-sky-wash px-4 text-center pt-20">
      <h1 className="text-3xl font-bold tracking-tight text-[#0E1418] sm:text-5xl">
        Something went{" "}
        <span className="font-display italic font-normal text-[1.12em] text-[#EE5428]">
          wrong.
        </span>
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#526373]">
        We hit an unexpected issue loading this view. Please try again.
      </p>
      <Button type="button" variant="coral" className="mt-6" onClick={reset}>
        <RotateCcw className="size-4" />
        Try Again
      </Button>
    </main>
  );
}
