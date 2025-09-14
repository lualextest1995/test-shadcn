import z from "zod";
import AppCombobox from "./components/custom/combobox";
import AppForm from "./components/custom/form";
import AppInput from "./components/custom/input";
import AppComboboxMultiple from "./components/custom/multipleCombobox";
import AppMultipleSelect from "./components/custom/multipleSelect";
import AppSelect from "./components/custom/select";
import type { FormFieldConfig, AppFormHandle } from "./components/custom/form";
import { useRef } from "react";
import EditLayout from "./components/layout/editLayout";
import SearchbarLayout from "./components/layout/searchbarLayout";
import DualFormLayout from "./components/layout/dualEditLayout";

export default function App() {
  const formRef = useRef<AppFormHandle>(null);
  const options1 = [
    { value: "new-york", label: "New York", disabled: true },
    { value: "los-angeles", label: "Los Angeles" },
    { value: "chicago", label: "Chicago" },
    { value: "houston", label: "Houston" },
    { value: "phoenix", label: "Phoenix" },
  ];

  const options2 = [
    { value: "carrot", label: "Carrot" },
    { value: "broccoli", label: "Broccoli" },
    { value: "spinach", label: "Spinach" },
    { value: "potato", label: "Potato" },
    { value: "cabbage", label: "Cabbage" },
  ];

  const categories = [
    {
      value: "clothing",
      label: "Clothing",
    },
    {
      value: "footwear",
      label: "Footwear",
    },
    {
      value: "accessories",
      label: "Accessories",
    },
    {
      value: "jewelry",
      label: "Jewelry",
      disable: true,
    },
    {
      value: "outerwear",
      label: "Outerwear",
    },
    {
      value: "fragrance",
      label: "Fragrance",
    },
    {
      value: "makeup",
      label: "Makeup",
    },
    {
      value: "skincare",
      label: "Skincare",
    },
    {
      value: "furniture",
      label: "Furniture",
    },
    {
      value: "lighting",
      label: "Lighting",
    },
    {
      value: "kitchenware",
      label: "Kitchenware",
      disable: true,
    },
    {
      value: "computers",
      label: "Computers",
    },
    {
      value: "audio",
      label: "Audio",
    },
    {
      value: "wearables",
      label: "Wearables",
    },
    {
      value: "supplements",
      label: "Supplements",
    },
    {
      value: "sportswear",
      label: "Sportswear",
    },
  ];

  const groupedOptions = [
    {
      isGroup: true,
      label: "Cities",
      value: "cities",
      children: options1,
    },
    {
      isGroup: true,
      label: "Vegetables",
      value: "vegetables",
      children: options2,
    },
  ];

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "Email",
      field: "email",
      defaultValue: "",
      schema: z.string().email({ message: "Invalid email address" }),
      placeholder: "Please enter your email address",
    },
    {
      type: "select",
      label: "City",
      field: "city",
      defaultValue: "",
      options: groupedOptions,
      schema: z.string().min(1, { message: "Please select a city" }),
      placeholder: "Select a city",
    },
    {
      type: "combobox",
      label: "Fruits1",
      field: "fruits",
      defaultValue: "Carrot",
      options: groupedOptions,
      schema: z.string().min(1, { message: "Please select a fruit" }),
      placeholder: "Select a fruit",
    },
    {
      type: "combobox-multiple",
      label: "Cities and Vegetables",
      field: "citiesAndVegetables",
      defaultValue: [],
      options: groupedOptions,
      schema: z
        .array(z.string())
        .min(1, { message: "Please select at least one option" }),
      placeholder: "Select options...",
    },
  ];

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <div className="w-3xl">
        <AppInput
          placeholder="Please enter your email address"
          description="asda sdasdsa asdasdas"
        />
        <br />
        <AppInput
          label="Email"
          hasInlineLabel
          placeholder="Please enter your email address"
          description="asda sdasdsa asdasdas"
        />
        <br />
        <AppSelect options={groupedOptions} placeholder="123" />
        <br />
        <AppSelect
          options={options1}
          label="City"
          hasInlineLabel
          placeholder="123"
        />
        <br />
        <AppMultipleSelect
          options={categories}
          label="Categories"
          placeholder="Please select categories 123456"
          hasInlineLabel
          hidePlaceholderWhenSelected
        />
        <br />
        <AppMultipleSelect
          options={categories}
          placeholder="Please select categories"
        />
        <br />
        <AppCombobox
          label="Fruits"
          hasInlineLabel
          options={groupedOptions}
          placeholder="123"
        />
        <br />
        <AppCombobox options={options1} />
        <br />
        <AppComboboxMultiple options={options1} />
        <br />
        <AppComboboxMultiple
          options={groupedOptions}
          hasInlineLabel
          label="Cities and Vegetables"
          placeholder="Select options..."
        />
        <br />
        <EditLayout
          title="編輯個人資料"
          subtitle="更新您的帳戶資訊和偏好設定"
          form={<AppForm ref={formRef} formInfo={formInfo} showLabel />}
          buttons={
            <button type="button" onClick={() => formRef.current?.validate()}>
              Submit
            </button>
          }
        />
        <br />
        <SearchbarLayout
          form={
            <AppForm ref={formRef} formInfo={formInfo} showLabel inlineLabel />
          }
          buttons={
            <button type="button" onClick={() => formRef.current?.validate()}>
              Submit
            </button>
          }
        />
        <br />
        <DualFormLayout
          form={
            <AppForm ref={formRef} formInfo={formInfo} showLabel inlineLabel />
          }
          buttons={
            <button type="button" onClick={() => formRef.current?.validate()}>
              Submit
            </button>
          }
        />
        <br />
        {/* <AppForm ref={formRef} formInfo={formInfo} showLabel inlineLabel />
        <button type="button" onClick={() => formRef.current?.validate()}>
          Submit
        </button>
        <br />
        <button type="button" onClick={() => formRef.current?.getValues()}>
          Get Values
        </button> */}
      </div>
    </div>
  );
}
