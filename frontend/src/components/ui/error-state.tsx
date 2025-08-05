import { CircleAlert, type LucideIcon } from "lucide-react";

export default function ErrorState({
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
          className="w-16 h-16 mb-4 text-red-500"
          strokeWidth={1}
        />
      ) : (
        <CircleAlert className="w-16 h-16 mb-4 text-red-500" strokeWidth={1} />
      )}
      <p className="text-lg text-muted-foreground font-medium">
        {label || "An error occurred"}
      </p>
    </div>
  );
}
