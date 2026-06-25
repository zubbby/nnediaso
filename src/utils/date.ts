export function calculateEstimatedDueDate(lmpDate: string): string | null {
  if (!lmpDate) return null;

  const lmp = new Date(lmpDate);
  if (Number.isNaN(lmp.getTime())) return null;

  const due = new Date(lmp);
  due.setDate(due.getDate() + 280);

  return due.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
