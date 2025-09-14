// import type { ReactNode } from "react";

// type Props = {
//   form: ReactNode;
//   buttons: ReactNode;
// };

// function SearchbarLayout({ form, buttons }: Props) {
//   return (
//     <div className="flex justify-between">
//       <div className="flex gap-3">{form}</div>
//       <div className="flex gap-3">{buttons}</div>
//     </div>
//   );
// }

// export default SearchbarLayout;
import type { ReactNode } from "react";

type Props = {
  form: ReactNode;
  buttons: ReactNode;
  className?: string;
};

function SearchbarLayout({ form, buttons, className = "" }: Props) {
  return (
    <div
      className={`
      bg-white rounded-xl shadow-md border border-gray-200 p-4
      ${className}
    `}
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        {/* Search Form Section */}
        <div className="flex flex-col sm:flex-row gap-3 flex-1 min-w-0">
          {form}
        </div>

        {/* Action Buttons Section */}
        <div className="flex gap-3 flex-shrink-0">{buttons}</div>
      </div>
    </div>
  );
}

export default SearchbarLayout;
