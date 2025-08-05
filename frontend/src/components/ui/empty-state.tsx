import { Inbox, type LucideIcon } from "lucide-react";

export default function EmptyState({
  label,
  Icon,
}: {
  label?: string;
  Icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
      {Icon ? (
        <Icon
          className="w-16 h-16 mb-4 text-muted-foreground"
          strokeWidth={1}
        />
      ) : (
        <Inbox
          className="w-16 h-16 mb-4 text-muted-foreground"
          strokeWidth={1}
        />
      )}
      <p className="text-lg text-muted-foreground font-medium">
        {label || "No data"}
      </p>
    </div>
  );
}
