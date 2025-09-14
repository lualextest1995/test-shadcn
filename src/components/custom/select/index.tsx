import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
  SelectGroup,
} from "@/components/ui/select";

type Option = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: Option[];
  disabled?: boolean;
};

type AppSelectProps = Omit<
  React.ComponentProps<typeof Select>,
  "onValueChange"
> & {
  options: Option[];
  label?: string;
  hasInlineLabel?: boolean;
  placeholder?: string;
  onChange?: (value: string) => void;
};

export default function AppSelect({
  options,
  label,
  hasInlineLabel,
  placeholder,
  onChange,
  ...props
}: AppSelectProps) {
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
      <Select {...props} onValueChange={onChange}>
        <SelectTrigger id={id} className="dark:!bg-background w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) =>
            option.isGroup ? (
              <SelectGroup key={option.label}>
                <SelectLabel>{option.label}</SelectLabel>
                {option.children?.map((child) => (
                  <SelectItem
                    key={child.value}
                    value={child.value}
                    disabled={child.disabled}
                  >
                    {child.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            ) : (
              <SelectItem
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </SelectItem>
            )
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
