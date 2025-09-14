import { useId } from "react";
import type { Option } from "@/components/ui/multi-select";
import MultipleSelector from "@/components/ui/multi-select";

type AppMultipleSelectProps = React.ComponentProps<typeof MultipleSelector> & {
  options?: Option[];
  label?: string;
  hasInlineLabel?: boolean;
};

export default function AppMultipleSelect({
  options: categories,
  label,
  hasInlineLabel,
  ...props
}: AppMultipleSelectProps) {
  const id = useId();
  const showInlineLabel = hasInlineLabel && label;
  return (
    <div className="group relative w-full">
      {showInlineLabel && (
        <label
          htmlFor={id}
          className="bg-background text-foreground absolute start-2 top-0 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-disabled:opacity-50"
        >
          {label}
        </label>
      )}
      <MultipleSelector
        defaultOptions={categories}
        emptyIndicator={<p className="text-center text-sm">No results found</p>}
        className="w-full"
        {...props}
      />
    </div>
  );
}
