"use client";

import { PortfolioError } from "@/components/PortfolioError";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <PortfolioError locale="en" reset={reset} />;
}
