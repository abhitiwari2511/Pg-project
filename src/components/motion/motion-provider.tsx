"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "./smooth-scroll-provider";
import { PgDataProvider } from "@/components/providers/pg-data-provider";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PgDataProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </PgDataProvider>
    </MotionConfig>
  );
}
