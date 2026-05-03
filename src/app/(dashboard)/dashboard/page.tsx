import type { Metadata } from "next";
import { EmptyState } from "@/components/dashboard/empty-state";

export const metadata: Metadata = {
  title: "Dashboard — Prompt-Git",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-[var(--color-muted-foreground)] mt-1">
          Manage and version your prompts
        </p>
      </div>
      <EmptyState />
    </div>
  );
}
