# Shadcn 表單系統 - 快速參考

## 🚀 快速開始

### 1. 基本用法

```tsx
import { useRef } from "react";
import { z } from "zod";
import EditLayout from "@/components/layout/editLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function MyForm() {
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
  ];

  const handleSubmit = async () => {
    const isValid = await formRef.current?.validate();
    if (isValid) {
      const values = formRef.current?.getValues();
      console.log(values);
    }
  };

  return (
    <EditLayout
      form={<AppForm ref={formRef} formInfo={formInfo} showLabel />}
      buttons={<Button onClick={handleSubmit}>提交</Button>}
    />
  );
}
```

## 📋 支援的欄位類型

| 類型                | 說明                 | 必需屬性                             |
| ------------------- | -------------------- | ------------------------------------ |
| `input`             | 文字輸入框           | `type`, `field`, `schema`            |
| `select`            | 下拉選單             | `type`, `field`, `schema`, `options` |
| `combobox`          | 可搜尋下拉選單(單選) | `type`, `field`, `schema`, `options` |
| `combobox-multiple` | 可搜尋下拉選單(多選) | `type`, `field`, `schema`, `options` |

## 🎨 Layout 選項

- **EditLayout**: 垂直佈局 (表單在上，按鈕在下)
- **SearchbarLayout**: 水平佈局 (表單在左，按鈕在右)

## 🏷️ 標籤模式

```tsx
// 側邊標籤
<AppForm showLabel={true} inlineLabel={false} />

// 內聯標籤 (顯示在輸入框內)
<AppForm showLabel={true} inlineLabel={true} />

// 無標籤
<AppForm showLabel={false} />
```

## ✅ 驗證範例

```tsx
// 基本驗證
schema: z.string().min(1, { message: "此欄位必填" });

// 電子郵件驗證
schema: z.string().email({ message: "請輸入有效的電子郵件" });

// 數字範圍驗證
schema: z.number().min(0).max(100);

// 陣列驗證 (多選)
schema: z.array(z.string()).min(1, { message: "至少選擇一個選項" });
```

## 🔗 完整文檔

詳細說明請參考 [FORM_LAYOUT_GUIDE.md](./FORM_LAYOUT_GUIDE.md)
