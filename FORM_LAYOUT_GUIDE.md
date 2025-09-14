# Shadcn 表單與 Layout 系統完整指南

## 📖 目錄

- [概述](#概述)
- [架構設計](#架構設計)
- [核心組件](#核心組件)
- [使用指南](#使用指南)
- [API 參考](#api-參考)
- [擴展指南](#擴展指南)
- [最佳實踐](#最佳實踐)
- [常見問題](#常見問題)

---

## 概述

本系統基於 **shadcn/ui** + **React Hook Form** + **Zod** 構建，提供了一套完整的表單和佈局解決方案。系統具有高度的彈性和可擴展性，支援配置驅動的表單生成和模組化的佈局組件。

### 🎯 主要特色

- **配置驅動**: 通過 JSON 配置快速生成表單
- **類型安全**: 完整的 TypeScript 支援
- **模組化設計**: 可重用的組件架構
- **響應式佈局**: 支援多種 Layout 模式
- **表單驗證**: 整合 Zod 的強大驗證功能
- **自訂樣式**: 基於 Tailwind CSS 的靈活樣式系統

---

## 架構設計

### 🏗️ 整體架構

```
src/
├── components/
│   ├── custom/           # 自訂組件
│   │   ├── form/         # 表單核心組件
│   │   ├── input/        # 輸入框組件
│   │   ├── select/       # 選擇框組件
│   │   ├── combobox/     # 下拉選擇組件
│   │   └── ...
│   ├── layout/           # 佈局組件
│   │   ├── editLayout.tsx
│   │   ├── searchbarLayout.tsx
│   │   └── ...
│   └── ui/               # shadcn/ui 基礎組件
└── ...
```

### 🔗 組件關係圖

```mermaid
graph TD
    A[App.tsx] --> B[Layout Components]
    A --> C[AppForm]
    C --> D[Custom Input Components]
    C --> E[Form Validation]
    B --> F[form: ReactNode]
    B --> G[buttons: ReactNode]
    D --> H[shadcn/ui Components]
```

---

## 核心組件

### 1. **AppForm** - 表單核心組件

主要的表單組件，支援配置驅動的表單生成。

```tsx
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
```

#### 主要功能

- 動態表單欄位生成
- 內建表單驗證
- 支援多種輸入類型
- 靈活的標籤顯示模式

### 2. **Layout Components** - 佈局組件

提供多種預設的佈局模式：

- **EditLayout**: 垂直佈局，適合編輯表單
- **SearchbarLayout**: 水平佈局，適合搜尋表單

### 3. **Custom Input Components** - 自訂輸入組件

- **AppInput**: 文字輸入框
- **AppSelect**: 下拉選單
- **AppCombobox**: 可搜尋下拉選單（單選）
- **AppComboboxMultiple**: 可搜尋下拉選單（多選）

---

## 使用指南

### 🚀 快速開始

#### 步驟 1: 定義表單配置

```tsx
import { z } from "zod";
import type { FormFieldConfig } from "@/components/custom/form";

const formInfo: FormFieldConfig[] = [
  {
    type: "input",
    label: "用戶名稱",
    field: "username",
    defaultValue: "",
    schema: z.string().min(1, { message: "請輸入用戶名稱" }),
    placeholder: "請輸入用戶名稱",
  },
  {
    type: "select",
    label: "分類",
    field: "category",
    defaultValue: "",
    options: [
      { value: "option1", label: "選項1" },
      { value: "option2", label: "選項2" },
    ],
    schema: z.string().min(1, { message: "請選擇分類" }),
    placeholder: "選擇分類",
  },
];
```

#### 步驟 2: 設置表單引用和事件處理

```tsx
import { useRef } from "react";
import type { AppFormHandle } from "@/components/custom/form";

const formRef = useRef<AppFormHandle>(null);

const handleSubmit = async () => {
  const isValid = await formRef.current?.validate();
  if (isValid) {
    const values = formRef.current?.getValues();
    console.log("表單值:", values);
    // 處理提交邏輯
  }
};
```

#### 步驟 3: 在 Layout 中使用

```tsx
import EditLayout from "@/components/layout/editLayout";
import AppForm from "@/components/custom/form";
import { Button } from "@/components/ui/button";

// 在組件中使用
<EditLayout
  form={
    <AppForm
      ref={formRef}
      formInfo={formInfo}
      showLabel={true}
      inlineLabel={false}
    />
  }
  buttons={
    <>
      <Button variant="outline" onClick={handleCancel}>
        取消
      </Button>
      <Button onClick={handleSubmit}>提交</Button>
    </>
  }
/>;
```

---

## API 參考

### AppForm Props

| 屬性          | 類型                | 預設值  | 說明             |
| ------------- | ------------------- | ------- | ---------------- |
| `formInfo`    | `FormFieldConfig[]` | -       | 表單欄位配置陣列 |
| `showLabel`   | `boolean`           | `false` | 是否顯示標籤     |
| `inlineLabel` | `boolean`           | `false` | 是否使用內聯標籤 |

### AppFormHandle Methods

| 方法          | 返回類型                  | 說明                   |
| ------------- | ------------------------- | ---------------------- |
| `validate()`  | `Promise<boolean>`        | 觸發驗證並返回是否通過 |
| `getValues()` | `Record<string, unknown>` | 獲取當前表單值         |

### FormFieldConfig Types

#### 基礎類型

```tsx
type FormFieldBase = {
  label: string; // 欄位標籤
  field: string; // 欄位名稱
  defaultValue: unknown; // 預設值
  placeholder?: string; // 提示文字
};
```

#### Input 欄位

```tsx
type InputField = FormFieldBase & {
  type: "input";
  schema: z.ZodTypeAny; // Zod 驗證規則
};
```

#### Select 欄位

```tsx
type SelectField = FormFieldBase & {
  type: "select";
  options: Option[]; // 選項陣列
  schema: z.ZodTypeAny;
};
```

#### Option 類型

```tsx
type Option = {
  isGroup?: boolean; // 是否為群組
  value: string; // 選項值
  label: string; // 顯示文字
  children?: Option[]; // 子選項（群組模式）
  disabled?: boolean; // 是否禁用
};
```

### Layout Components Props

#### EditLayout / SearchbarLayout

```tsx
type Props = {
  form: ReactNode; // 表單內容
  buttons: ReactNode; // 按鈕區域
};
```

---

## 擴展指南

### 🔧 添加新的輸入類型

#### 步驟 1: 創建新的輸入組件

```tsx
// src/components/custom/newInput/index.tsx
import type { ComponentProps } from "react";

type NewInputProps = ComponentProps<"input"> & {
  label?: string;
  hasInlineLabel?: boolean;
  // 自訂屬性
};

export default function NewInput({
  label,
  hasInlineLabel,
  ...props
}: NewInputProps) {
  // 組件實現
  return <div>{/* 自訂輸入組件 */}</div>;
}
```

#### 步驟 2: 更新 FormFieldConfig 類型

```tsx
// src/components/custom/form/index.tsx

type NewInputField = FormFieldBase & {
  type: "new-input";
  schema: z.ZodTypeAny;
  // 新輸入類型的特定屬性
};

export type FormFieldConfig =
  | InputField
  | SelectField
  | ComboboxField
  | ComboboxMultipleField
  | NewInputField; // 添加新類型
```

#### 步驟 3: 在 AppForm 中添加處理邏輯

```tsx
// 在 switch 語句中添加新的 case
switch (item.type) {
  case "input":
    return <AppInput {...props} />;
  case "select":
    return <AppSelect {...props} />;
  // ... 其他 cases
  case "new-input":
    return <NewInput {...props} />;
  default:
    return null;
}
```

### 🎨 創建新的 Layout

```tsx
// src/components/layout/customLayout.tsx
import type { ReactNode } from "react";

type Props = {
  form: ReactNode;
  buttons: ReactNode;
  title?: string; // 自訂屬性
};

function CustomLayout({ form, buttons, title }: Props) {
  return (
    <div className="custom-layout-styles">
      {title && <h2>{title}</h2>}
      <div className="form-section">{form}</div>
      <div className="buttons-section">{buttons}</div>
    </div>
  );
}

export default CustomLayout;
```

---

## 最佳實踐

### ✅ 建議做法

1. **使用 TypeScript**: 充分利用類型檢查
2. **配置驅動**: 優先使用配置而非硬編碼
3. **組件復用**: 善用現有的自訂組件
4. **驗證規則**: 使用 Zod 定義清晰的驗證邏輯
5. **響應式設計**: 利用 Tailwind CSS 創建響應式佈局

### ❌ 避免做法

1. **直接修改 shadcn/ui 組件**: 應該通過自訂組件包裝
2. **硬編碼表單結構**: 應該使用配置驅動的方式
3. **忽略無障礙設計**: 確保表單對所有用戶友好
4. **過度巢狀**: 保持組件結構的簡潔

### 📋 代碼範例

#### 完整表單範例

```tsx
import { useRef } from "react";
import { z } from "zod";
import EditLayout from "@/components/layout/editLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function UserForm() {
  const formRef = useRef<AppFormHandle>(null);

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "姓名",
      field: "name",
      defaultValue: "",
      schema: z.string().min(1, { message: "請輸入姓名" }),
      placeholder: "請輸入您的姓名",
    },
    {
      type: "input",
      label: "電子郵件",
      field: "email",
      defaultValue: "",
      schema: z.string().email({ message: "請輸入有效的電子郵件" }),
      placeholder: "example@email.com",
    },
    {
      type: "select",
      label: "部門",
      field: "department",
      defaultValue: "",
      options: [
        { value: "engineering", label: "工程部" },
        { value: "marketing", label: "行銷部" },
        { value: "sales", label: "銷售部" },
      ],
      schema: z.string().min(1, { message: "請選擇部門" }),
      placeholder: "選擇您的部門",
    },
  ];

  const handleSubmit = async () => {
    const isValid = await formRef.current?.validate();
    if (isValid) {
      const values = formRef.current?.getValues();
      console.log("提交數據:", values);
      // API 調用邏輯
    }
  };

  const handleReset = () => {
    // 重置邏輯
    window.location.reload();
  };

  return (
    <EditLayout
      form={
        <AppForm
          ref={formRef}
          formInfo={formInfo}
          showLabel={true}
          inlineLabel={false}
        />
      }
      buttons={
        <>
          <Button variant="outline" onClick={handleReset}>
            重置
          </Button>
          <Button onClick={handleSubmit}>提交</Button>
        </>
      }
    />
  );
}

export default UserForm;
```

---

## 常見問題

### ❓ Q: 如何自訂驗證訊息？

**A:** 在 Zod schema 中定義自訂訊息：

```tsx
schema: z.string()
  .min(1, { message: "此欄位不能為空" })
  .max(50, { message: "最多50個字符" });
```

### ❓ Q: 如何設置條件顯示欄位？

**A:** 目前系統不直接支援條件邏輯，建議在配置層面處理：

```tsx
const formInfo: FormFieldConfig[] = [
  // 基礎欄位
  baseField,
  // 條件欄位
  ...(condition ? [conditionalField] : []),
];
```

### ❓ Q: 如何處理複雜的巢狀數據？

**A:** 使用 Zod 的巢狀 schema：

```tsx
schema: z.object({
  address: z.object({
    street: z.string(),
    city: z.string(),
  }),
});
```

### ❓ Q: 如何自訂樣式？

**A:** 通過 Tailwind CSS 類別或自訂 CSS：

```tsx
// 在自訂組件中添加樣式類別
<div className="custom-styles">{/* 組件內容 */}</div>
```

### ❓ Q: 如何處理非同步驗證？

**A:** 使用 Zod 的 `refine` 方法：

```tsx
schema: z.string().refine(
  async (value) => {
    // 非同步驗證邏輯
    return await checkUniqueness(value);
  },
  { message: "此值已存在" }
);
```

---

## 🔗 相關資源

- [shadcn/ui 文檔](https://ui.shadcn.com/)
- [React Hook Form 文檔](https://react-hook-form.com/)
- [Zod 文檔](https://zod.dev/)
- [Tailwind CSS 文檔](https://tailwindcss.com/)

---

## 📝 更新日誌

### v1.0.0 (2025-09-14)

- 初始版本發布
- 基礎表單和佈局系統
- 支援 4 種輸入類型
- 2 種預設佈局模式

---

_此文檔會持續更新，如有問題或建議，請聯繫開發團隊。_
