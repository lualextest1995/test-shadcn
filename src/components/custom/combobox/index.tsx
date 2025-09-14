"use client";

import { useId, useState } from "react";

import { CheckIcon, ChevronDownIcon } from "lucide-react";

type Option = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: Option[];
  disabled?: boolean;
};

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type AppComboboxProps = {
  options: Option[];
  label?: string;
  hasInlineLabel?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export default function AppCombobox({
  options,
  label,
  hasInlineLabel,
  placeholder,
  value: controlledValue,
  onChange,
}: AppComboboxProps) {
  const id = useId();
  const [open, setOpen] = useState<boolean>(false);
  const [internalValue, setInternalValue] = useState<string>("");

  const value = controlledValue ?? internalValue;
  const showInlineLabel = hasInlineLabel && label;

  const handleValueChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  // Find the label for the selected value
  const selectedLabel = (() => {
    for (const option of options) {
      if (option.isGroup && option.children) {
        const child = option.children.find((child) => child.value === value);
        if (child) return child.label;
      } else if (option.value === value) {
        return option.label;
      }
    }
    return undefined;
  })();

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
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="bg-background hover:bg-background border-input w-full justify-between px-3 font-normal outline-offset-0 outline-none focus-visible:outline-[3px]"
          >
            {value ? (
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate">{selectedLabel || value}</span>
              </span>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
            <ChevronDownIcon
              size={16}
              className="text-muted-foreground/80 shrink-0"
              aria-hidden="true"
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="border-input w-full min-w-[var(--radix-popper-anchor-width)] p-0"
          align="start"
        >
          <Command>
            <CommandInput
              placeholder={`Search ${label?.toLowerCase() || "item"}...`}
            />
            <CommandList>
              <CommandEmpty>No item found.</CommandEmpty>
              {options.map((option) =>
                option.isGroup && option.children ? (
                  <CommandGroup key={option.value} heading={option.label}>
                    {option.children.map((child) => (
                      <CommandItem
                        key={child.value}
                        value={child.value}
                        disabled={child.disabled}
                        onSelect={(currentValue) => {
                          handleValueChange(currentValue);
                          setOpen(false);
                        }}
                      >
                        {child.label}
                        {value === child.value && (
                          <CheckIcon size={16} className="ml-auto" />
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ) : (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    onSelect={(currentValue) => {
                      handleValueChange(currentValue);
                      setOpen(false);
                    }}
                  >
                    {option.label}
                    {value === option.value && (
                      <CheckIcon size={16} className="ml-auto" />
                    )}
                  </CommandItem>
                )
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
