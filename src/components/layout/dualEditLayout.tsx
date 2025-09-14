import type { ReactNode } from "react";

type Props = {
  form: ReactNode;
  buttons: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
};

function dualEditLayout({ form, buttons }: Props) {
  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Single Card Container */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Form Section with 2 Column Grid */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
            {form}
          </div>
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

export default dualEditLayout;
