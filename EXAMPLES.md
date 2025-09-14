# 表單系統範例展示

本文件展示各種表單配置的實際應用範例。

## 範例 1: 用戶註冊表單

```tsx
import { useRef } from "react";
import { z } from "zod";
import EditLayout from "@/components/layout/editLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function UserRegistrationForm() {
  const formRef = useRef<AppFormHandle>(null);

  const departments = [
    { value: "engineering", label: "工程部" },
    { value: "marketing", label: "行銷部" },
    { value: "sales", label: "銷售部" },
    { value: "hr", label: "人力資源部" },
  ];

  const skills = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "react", label: "React" },
    { value: "vue", label: "Vue.js" },
    { value: "angular", label: "Angular" },
  ];

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "姓名",
      field: "name",
      defaultValue: "",
      schema: z.string().min(2, { message: "姓名至少需要2個字符" }),
      placeholder: "請輸入您的姓名",
    },
    {
      type: "input",
      label: "電子郵件",
      field: "email",
      defaultValue: "",
      schema: z.string().email({ message: "請輸入有效的電子郵件地址" }),
      placeholder: "example@company.com",
    },
    {
      type: "select",
      label: "部門",
      field: "department",
      defaultValue: "",
      options: departments,
      schema: z.string().min(1, { message: "請選擇您的部門" }),
      placeholder: "選擇部門",
    },
    {
      type: "combobox-multiple",
      label: "技能",
      field: "skills",
      defaultValue: [],
      options: skills,
      schema: z.array(z.string()).min(1, { message: "請至少選擇一項技能" }),
      placeholder: "選擇您的技能...",
    },
  ];

  const handleSubmit = async () => {
    const isValid = await formRef.current?.validate();
    if (isValid) {
      const values = formRef.current?.getValues();
      console.log("用戶註冊數據:", values);
      // 提交到後端 API
    }
  };

  const handleReset = () => {
    window.location.reload();
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">用戶註冊</h1>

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
            <Button onClick={handleSubmit}>註冊</Button>
          </>
        }
      />
    </div>
  );
}

export default UserRegistrationForm;
```

## 範例 2: 搜尋過濾器

```tsx
import { useRef } from "react";
import { z } from "zod";
import SearchbarLayout from "@/components/layout/searchbarLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function ProductSearchFilter() {
  const formRef = useRef<AppFormHandle>(null);

  const categories = [
    { value: "electronics", label: "電子產品" },
    { value: "clothing", label: "服裝" },
    { value: "books", label: "書籍" },
    { value: "home", label: "家居用品" },
  ];

  const brands = [
    { value: "apple", label: "Apple" },
    { value: "samsung", label: "Samsung" },
    { value: "sony", label: "Sony" },
    { value: "lg", label: "LG" },
  ];

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "關鍵字",
      field: "keyword",
      defaultValue: "",
      schema: z.string().optional(),
      placeholder: "搜尋產品...",
    },
    {
      type: "combobox",
      label: "分類",
      field: "category",
      defaultValue: "",
      options: categories,
      schema: z.string().optional(),
      placeholder: "選擇分類",
    },
    {
      type: "combobox-multiple",
      label: "品牌",
      field: "brands",
      defaultValue: [],
      options: brands,
      schema: z.array(z.string()).optional(),
      placeholder: "選擇品牌...",
    },
  ];

  const handleSearch = async () => {
    const values = formRef.current?.getValues();
    console.log("搜尋條件:", values);
    // 執行搜尋邏輯
  };

  const handleClear = () => {
    window.location.reload();
  };

  return (
    <div className="w-full p-4">
      <SearchbarLayout
        form={
          <AppForm
            ref={formRef}
            formInfo={formInfo}
            showLabel={true}
            inlineLabel={true} // 使用內聯標籤節省空間
          />
        }
        buttons={
          <>
            <Button variant="outline" onClick={handleClear}>
              清除
            </Button>
            <Button onClick={handleSearch}>搜尋</Button>
          </>
        }
      />
    </div>
  );
}

export default ProductSearchFilter;
```

## 範例 3: 自訂 Layout 範例

```tsx
import { useRef } from "react";
import { z } from "zod";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// 自訂卡片式 Layout
function CardLayout({
  form,
  buttons,
  title,
}: {
  form: React.ReactNode;
  buttons: React.ReactNode;
  title: string;
}) {
  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {form}
        <div className="flex justify-end space-x-2 pt-4">{buttons}</div>
      </CardContent>
    </Card>
  );
}

function LoginForm() {
  const formRef = useRef<AppFormHandle>(null);

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "電子郵件",
      field: "email",
      defaultValue: "",
      schema: z.string().email({ message: "請輸入有效的電子郵件" }),
      placeholder: "輸入您的電子郵件",
    },
    {
      type: "input",
      label: "密碼",
      field: "password",
      defaultValue: "",
      schema: z.string().min(6, { message: "密碼至少需要6個字符" }),
      placeholder: "輸入您的密碼",
    },
  ];

  const handleLogin = async () => {
    const isValid = await formRef.current?.validate();
    if (isValid) {
      const values = formRef.current?.getValues();
      console.log("登錄數據:", values);
      // 執行登錄邏輯
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <CardLayout
        title="用戶登錄"
        form={
          <AppForm
            ref={formRef}
            formInfo={formInfo}
            showLabel={true}
            inlineLabel={true}
          />
        }
        buttons={
          <Button onClick={handleLogin} className="w-full">
            登錄
          </Button>
        }
      />
    </div>
  );
}

export default LoginForm;
```

## 範例 4: 複雜驗證規則

```tsx
import { useRef } from "react";
import { z } from "zod";
import EditLayout from "@/components/layout/editLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function AdvancedValidationForm() {
  const formRef = useRef<AppFormHandle>(null);

  const formInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "用戶名",
      field: "username",
      defaultValue: "",
      schema: z
        .string()
        .min(3, { message: "用戶名至少需要3個字符" })
        .max(20, { message: "用戶名不能超過20個字符" })
        .regex(/^[a-zA-Z0-9_]+$/, { message: "只能包含字母、數字和下劃線" }),
      placeholder: "輸入用戶名",
    },
    {
      type: "input",
      label: "密碼",
      field: "password",
      defaultValue: "",
      schema: z
        .string()
        .min(8, { message: "密碼至少需要8個字符" })
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
          message: "密碼必須包含大小寫字母和數字",
        }),
      placeholder: "輸入密碼",
    },
    {
      type: "input",
      label: "確認密碼",
      field: "confirmPassword",
      defaultValue: "",
      schema: z.string().min(1, { message: "請確認密碼" }),
      placeholder: "再次輸入密碼",
    },
    {
      type: "input",
      label: "年齡",
      field: "age",
      defaultValue: "",
      schema: z
        .string()
        .refine((val) => !isNaN(Number(val)), { message: "請輸入有效數字" })
        .refine((val) => Number(val) >= 18, { message: "年齡必須大於等於18歲" })
        .refine((val) => Number(val) <= 120, { message: "請輸入有效年齡" }),
      placeholder: "輸入年齡",
    },
  ];

  const handleSubmit = async () => {
    const isValid = await formRef.current?.validate();
    if (isValid) {
      const values = formRef.current?.getValues();

      // 額外的跨欄位驗證
      if (values.password !== values.confirmPassword) {
        alert("密碼和確認密碼不匹配");
        return;
      }

      console.log("表單數據:", values);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">進階驗證表單</h1>

      <EditLayout
        form={
          <AppForm
            ref={formRef}
            formInfo={formInfo}
            showLabel={true}
            inlineLabel={false}
          />
        }
        buttons={<Button onClick={handleSubmit}>提交</Button>}
      />
    </div>
  );
}

export default AdvancedValidationForm;
```

## 範例 5: 動態表單

```tsx
import { useState, useRef } from "react";
import { z } from "zod";
import EditLayout from "@/components/layout/editLayout";
import AppForm, {
  type FormFieldConfig,
  type AppFormHandle,
} from "@/components/custom/form";
import { Button } from "@/components/ui/button";

function DynamicForm() {
  const formRef = useRef<AppFormHandle>(null);
  const [userType, setUserType] = useState<"student" | "teacher" | "">("");

  const baseFormInfo: FormFieldConfig[] = [
    {
      type: "input",
      label: "姓名",
      field: "name",
      defaultValue: "",
      schema: z.string().min(1, { message: "請輸入姓名" }),
      placeholder: "請輸入姓名",
    },
    {
      type: "select",
      label: "用戶類型",
      field: "userType",
      defaultValue: "",
      options: [
        { value: "student", label: "學生" },
        { value: "teacher", label: "教師" },
      ],
      schema: z.string().min(1, { message: "請選擇用戶類型" }),
      placeholder: "選擇用戶類型",
    },
  ];

  const studentFields: FormFieldConfig[] = [
    {
      type: "input",
      label: "學號",
      field: "studentId",
      defaultValue: "",
      schema: z.string().min(1, { message: "請輸入學號" }),
      placeholder: "請輸入學號",
    },
    {
      type: "select",
      label: "年級",
      field: "grade",
      defaultValue: "",
      options: [
        { value: "1", label: "一年級" },
        { value: "2", label: "二年級" },
        { value: "3", label: "三年級" },
        { value: "4", label: "四年級" },
      ],
      schema: z.string().min(1, { message: "請選擇年級" }),
      placeholder: "選擇年級",
    },
  ];

  const teacherFields: FormFieldConfig[] = [
    {
      type: "input",
      label: "員工編號",
      field: "employeeId",
      defaultValue: "",
      schema: z.string().min(1, { message: "請輸入員工編號" }),
      placeholder: "請輸入員工編號",
    },
    {
      type: "combobox-multiple",
      label: "教授科目",
      field: "subjects",
      defaultValue: [],
      options: [
        { value: "math", label: "數學" },
        { value: "science", label: "科學" },
        { value: "english", label: "英語" },
        { value: "history", label: "歷史" },
      ],
      schema: z.array(z.string()).min(1, { message: "請選擇至少一個科目" }),
      placeholder: "選擇教授科目...",
    },
  ];

  // 根據用戶類型動態生成表單配置
  const formInfo = [
    ...baseFormInfo,
    ...(userType === "student" ? studentFields : []),
    ...(userType === "teacher" ? teacherFields : []),
  ];

  const handleSubmit = async () => {
    const values = formRef.current?.getValues();
    if (values?.userType !== userType) {
      setUserType(values?.userType as "student" | "teacher");
      return;
    }

    const isValid = await formRef.current?.validate();
    if (isValid) {
      console.log("動態表單數據:", values);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">動態表單範例</h1>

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
          <Button onClick={handleSubmit}>
            {userType ? "提交" : "確認用戶類型"}
          </Button>
        }
      />
    </div>
  );
}

export default DynamicForm;
```

這些範例展示了表單系統的各種應用場景，從簡單的登錄表單到複雜的動態表單，都可以通過配置輕鬆實現。
