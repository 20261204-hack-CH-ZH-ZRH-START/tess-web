import { WorkspaceShell } from "@/components/features/workspace/WorkspaceShell";

export default async function WorkspacePage({
  searchParams,
}: {
  readonly searchParams: Promise<{ readonly tab?: string | string[] }>;
}) {
  const { tab } = await searchParams;
  const initialTab = tab === "passport" ? "patient" : tab;
  switch (initialTab) {
    case "chat":
    case "booklet":
    case "patient":
    case "canvas":
      return <WorkspaceShell initialTab={initialTab} />;
    default:
      return <WorkspaceShell initialTab="counter" />;
  }
}
