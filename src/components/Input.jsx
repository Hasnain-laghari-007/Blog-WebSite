import React, { useId } from "react";

function Input({ label, type = "text", className = "", ...rest }, ref) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="inline-block mb-1 pl-1">
          {label}
        </label>
      )}

      <input
        id={id}
        type={type}
        ref={ref}
        className={`px-3 py-2 rounded-lg w-full ${className}`}
        {...rest}
      />
    </div>
  );
}

export default React.forwardRef(Input);
