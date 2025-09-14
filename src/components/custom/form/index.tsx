import { zodResolver } from "@hookform/resolvers/zod";
import { forwardRef, useImperativeHandle } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import AppInput from "../input";
import AppSelect from "../select";
import AppCombobox from "../combobox";
import AppComboboxMultiple from "../multipleCombobox";

type FormFieldBase = {
  label: string;
  field: string;
  defaultValue: unknown;
  placeholder?: string;
};

type InputField = FormFieldBase & {
  type: "input";
  schema: z.ZodTypeAny;
};

type Option = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: Option[];
  disabled?: boolean;
};

type SelectField = FormFieldBase & {
  type: "select";
  options: Option[];
  schema: z.ZodTypeAny;
};

type ComboboxField = FormFieldBase & {
  type: "combobox";
  options: Option[];
  schema: z.ZodTypeAny;
};

type ComboboxMultipleField = FormFieldBase & {
  type: "combobox-multiple";
  options: Option[];
  schema: z.ZodTypeAny;
};

export type FormFieldConfig =
  | InputField
  | SelectField
  | ComboboxField
  | ComboboxMultipleField;

type AppFormProps = {
  formInfo: FormFieldConfig[];
  showLabel?: boolean;
  inlineLabel?: boolean;
};

export type AppFormHandle = {
  /** 觸發驗證並回傳是否全部通過（自動聚焦第一個錯誤欄位） */
  validate: () => Promise<boolean>;
  /** 回傳目前表單值（不觸發驗證） */
  getValues: () => Record<string, unknown>;
};

const AppForm = forwardRef<AppFormHandle, AppFormProps>((props, ref) => {
  const { formInfo, showLabel = false, inlineLabel = false } = props;
  // 動態生成 zod schema
  const schema = z.object(
    Object.fromEntries(formInfo.map((item) => [item.field, item.schema]))
  );

  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: Object.fromEntries(
      formInfo.map((item) => [item.field, item.defaultValue])
    ),
  });

  const labelPositionClass = inlineLabel
    ? "flex flex-col items-start w-full"
    : "flex flex-row items-start w-full gap-4";

  const labelClass = inlineLabel
    ? "sr-only" // inline 模式下隱藏 label，因為會顯示在 placeholder 裡
    : "flex-shrink-0 min-w-[120px] flex items-start justify-end pt-3";

  const hasSideLabel = !inlineLabel && showLabel;
  const hasInlineLabel = inlineLabel && showLabel;

  // 父組件可呼叫方法
  useImperativeHandle(ref, () => ({
    validate: async () => {
      const isValid = await form.trigger();
      return isValid;
    },
    getValues: () => {
      console.log("getValues", form.getValues());
      return form.getValues();
    },
  }));

  return (
    <Form {...form}>
      {formInfo.map((item) => (
        <FormField
          key={item.field}
          control={form.control}
          name={item.field}
          render={({ field }) => (
            <FormItem className={labelPositionClass}>
              {hasSideLabel && (
                <FormLabel className={labelClass} htmlFor={item.field}>
                  {item.label}
                </FormLabel>
              )}
              <div className={hasInlineLabel ? "flex-1 w-full" : "w-full"}>
                <FormControl className="border w-full">
                  {(() => {
                    switch (item.type) {
                      case "input":
                        return (
                          <AppInput
                            placeholder={item.placeholder}
                            label={item.label}
                            hasInlineLabel={hasInlineLabel}
                            {...field}
                            value={field.value as string}
                          />
                        );
                      case "select":
                        return (
                          <AppSelect
                            options={item.options}
                            placeholder={item.placeholder}
                            label={item.label}
                            hasInlineLabel={hasInlineLabel}
                            {...field}
                            value={field.value as string}
                          />
                        );
                      case "combobox":
                        return (
                          <AppCombobox
                            options={item.options}
                            placeholder={item.placeholder}
                            label={item.label}
                            hasInlineLabel={hasInlineLabel}
                            {...field}
                            value={field.value as string}
                          />
                        );
                      case "combobox-multiple":
                        return (
                          <AppComboboxMultiple
                            options={item.options}
                            placeholder={item.placeholder}
                            label={item.label}
                            hasInlineLabel={hasInlineLabel}
                            {...field}
                            value={field.value as string[]}
                          />
                        );
                      default:
                        return null;
                    }
                  })()}
                </FormControl>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
      ))}
    </Form>
  );
});

export default AppForm;
