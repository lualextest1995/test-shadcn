// import type { ReactNode } from "react";

// type Props = {
//   form: ReactNode;
//   buttons: ReactNode;
// };

// function EditLayout({ form, buttons }: Props) {
//   return (
//     <div className="flex flex-col p-4 w-full">
//       <div className="grid grid-cols-1 gap-4">{form}</div>
//       <div className="flex gap-3 justify-end items-end mt-10">{buttons}</div>
//     </div>
//   );
// }
// export default EditLayout;
import type { ReactNode } from "react";

type Props = {
  form: ReactNode;
  buttons: ReactNode;
  title?: string;
  subtitle?: string;
};

function EditLayout({ form, buttons, title, subtitle }: Props) {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Single Card Container */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header Section (if provided) */}
        {(title || subtitle) && (
          <div className="px-8 pt-8 pb-6 border-b border-gray-100">
            {title && (
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
            )}
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>
        )}

        {/* Form Section */}
        <div className="p-8">
          <div className="space-y-6">{form}</div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Action Buttons Section */}
        <div className="px-8 py-6 bg-gray-50">
          <div className="flex flex-col sm:flex-row gap-3 justify-end items-center">
            {buttons}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditLayout;
