export function formatDeadline(deadlineAt: string | undefined): string | null {
  if (deadlineAt === undefined) {
    return null;
  }

  return new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(deadlineAt));
}
