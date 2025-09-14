import { Input } from "@/components/ui/input";
import { useId } from "react";
import type { ComponentProps } from "react";

type AppInputProps = ComponentProps<typeof Input> & {
  label?: string;
  hasInlineLabel?: boolean;
  description?: string;
};

export default function AppInput({
  label,
  hasInlineLabel,
  description,
  placeholder,
  ...props
}: AppInputProps) {
  const id = useId();
  const currentPlaceholder = hasInlineLabel ? " " : placeholder;
  const showInlineLabel = hasInlineLabel && label;
  return (
    <div className="w-full">
      <div className="group relative">
        {showInlineLabel && (
          <label
            htmlFor={id}
            className="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:text-foreground absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium"
          >
            <span className="bg-background inline-flex px-2">{label}</span>
          </label>
        )}
        <Input id={id} placeholder={currentPlaceholder} {...props} />
      </div>

      {description && (
        <p
          className="text-muted-foreground mt-1 text-xs"
          role="region"
          aria-live="polite"
        >
          {description}
        </p>
      )}
    </div>
  );
}
