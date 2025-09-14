"use client";

import { useId, useState } from "react";

import { CheckIcon, XIcon, X, ChevronDownIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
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

type Option = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: Option[];
  disabled?: boolean;
};

type AppComboboxMultipleProps = {
  options: Option[];
  label?: string;
  hasInlineLabel?: boolean;
  placeholder?: string;
  value?: string[];
  onChange?: (value: string[]) => void;
  disabled?: boolean;
  maxShownItems?: number;
};

export default function AppComboboxMultiple({
  options = [],
  label,
  hasInlineLabel,
  placeholder,
  value,
  onChange,
  disabled = false,
  maxShownItems = 2,
}: AppComboboxMultipleProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [internalSelectedValues, setInternalSelectedValues] = useState<
    string[]
  >([]);

  // Use controlled or uncontrolled pattern
  const selectedValues = value ?? internalSelectedValues;
  const setSelectedValues = onChange ?? setInternalSelectedValues;

  // Flatten options to handle groups
  const flattenedOptions: Option[] = [];
  options.forEach((option) => {
    if (option.isGroup && option.children) {
      flattenedOptions.push(...option.children);
    } else if (!option.isGroup) {
      flattenedOptions.push(option);
    }
  });

  const toggleSelection = (value: string) => {
    setSelectedValues(
      selectedValues.includes(value)
        ? selectedValues.filter((v) => v !== value)
        : [...selectedValues, value]
    );
  };

  const removeSelection = (value: string) => {
    setSelectedValues(selectedValues.filter((v) => v !== value));
  };

  const clearAll = () => {
    setSelectedValues([]);
  };

  const visibleItems = expanded
    ? selectedValues
    : selectedValues.slice(0, maxShownItems);
  const hiddenCount = selectedValues.length - visibleItems.length;

  const showInlineLabel = hasInlineLabel && label;

  return (
    <div className="group relative w-full  space-y-2">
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
            disabled={disabled}
            className="h-auto min-h-8 w-full justify-between hover:bg-transparent"
          >
            <div className="flex flex-wrap items-center gap-1 pe-2.5">
              {selectedValues.length > 0 ? (
                <>
                  {visibleItems.map((val) => {
                    const option = flattenedOptions.find(
                      (c) => c.value === val
                    );

                    return option ? (
                      <Badge key={val} variant="outline">
                        {option.label}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-4"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeSelection(val);
                          }}
                          asChild
                        >
                          <span>
                            <XIcon className="size-3" />
                          </span>
                        </Button>
                      </Badge>
                    ) : null;
                  })}
                  {hiddenCount > 0 || expanded ? (
                    <Badge
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpanded((prev) => !prev);
                      }}
                    >
                      {expanded ? "Show Less" : `+${hiddenCount} more`}
                    </Badge>
                  ) : null}
                </>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
            <span
              className={`flex items-center justify-center size-4 shrink-0 ${
                selectedValues.length > 0
                  ? "text-muted-foreground/80 hover:text-foreground cursor-pointer transition-colors"
                  : ""
              }`}
              onClick={(e) => {
                if (selectedValues.length === 0) {
                  return;
                }
                e.stopPropagation();
                clearAll();
              }}
            >
              {selectedValues.length > 0 ? (
                <X className="size-4 ml-2" />
              ) : (
                <ChevronDownIcon className="size-4 opacity-50 ml-2" />
              )}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-(--radix-popper-anchor-width) p-0">
          <Command>
            <CommandInput placeholder="Search..." />
            <CommandList>
              <CommandEmpty>No option found.</CommandEmpty>
              {/* Render grouped options */}
              {options
                .filter((option) => option.isGroup)
                .map((option) => (
                  <CommandGroup key={option.label} heading={option.label}>
                    {option.children?.map((child) => (
                      <CommandItem
                        key={child.value}
                        value={child.value}
                        disabled={child.disabled}
                        onSelect={() =>
                          !child.disabled && toggleSelection(child.value)
                        }
                      >
                        <span className="truncate">{child.label}</span>
                        {selectedValues.includes(child.value) && (
                          <CheckIcon size={16} className="ml-auto" />
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              {/* Render non-grouped options */}
              {options.filter((option) => !option.isGroup).length > 0 && (
                <CommandGroup>
                  {options
                    .filter((option) => !option.isGroup)
                    .map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled}
                        onSelect={() =>
                          !option.disabled && toggleSelection(option.value)
                        }
                      >
                        <span className="truncate">{option.label}</span>
                        {selectedValues.includes(option.value) && (
                          <CheckIcon size={16} className="ml-auto" />
                        )}
                      </CommandItem>
                    ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
