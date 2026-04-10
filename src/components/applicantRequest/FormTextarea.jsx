const FormTextarea = ({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  required = false,
  rows = 5,
  className = "",
}) => {
  return (
    <div className={className}>
      {/* LABEL */}
      {label && (
        <label
          htmlFor={name}
          className="mb-1.5 block text-[13px] font-medium text-[#4B5563]"
        >
          {label}
          {required && <span className="ml-1 text-[#EF4444]">*</span>}
        </label>
      )}

      {/* TEXTAREA */}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="w-full rounded-xl border border-[#D9E6DC] bg-white px-4 py-3 text-[14px] text-[#1F2937] outline-none transition focus:border-[#164A41] focus:ring-1 focus:ring-[#164A41]"
      />
    </div>
  );
};

export default FormTextarea;