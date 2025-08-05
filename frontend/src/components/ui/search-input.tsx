import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { Button } from "./button";
import { forwardRef } from "react";

export type SearchProps = React.InputHTMLAttributes<HTMLInputElement> & {
  value: string | number | readonly string[];
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const SearchInput = forwardRef<HTMLInputElement, SearchProps>(
  ({ className, value, onChange, ...props }, ref) => {
    return (
      <div className={cn("relative", className)}>
        <Input
          {...props}
          ref={ref}
          value={value}
          onChange={onChange}
          type="text"
          placeholder="Search..."
          className="peer block w-full py-[9px] px-10 text-sm"
        />
        <Search className="pointer-events-none absolute text-muted-foreground left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2" />
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "absolute text-muted-foreground right-2 top-1/2 h-[18px] w-[18px] -translate-y-1/2",
            value
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          )}
          onClick={() =>
            onChange({
              target: { value: "" },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        >
          <X />
        </Button>
      </div>
    );
  }
);

SearchInput.displayName = "SearchInput";

export default SearchInput;
