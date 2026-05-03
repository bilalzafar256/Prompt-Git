"use client";

import Lottie from "lottie-react";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import emptyAnimation from "../../../public/animations/empty-state.json";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)]/50 py-20 px-8 text-center">
      <div className="w-40 h-40">
        <Lottie animationData={emptyAnimation} loop={true} />
      </div>
      <h2 className="mt-4 text-xl font-semibold text-[var(--color-foreground)]">
        No prompts yet
      </h2>
      <p className="mt-2 text-sm text-[var(--color-muted-foreground)] max-w-sm">
        Create your first prompt and start building with version control,
        branching, and AI-powered iteration.
      </p>
      <Button className="mt-6 gap-2" asChild>
        <Link href="/prompts/new">
          <Plus className="h-4 w-4" />
          Create your first prompt
        </Link>
      </Button>
    </div>
  );
}
