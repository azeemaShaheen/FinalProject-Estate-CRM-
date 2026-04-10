const FormInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
  className = "",
}) => {
  return (
    <div className={className}>
      {/* LABEL */}
      <label className="mb-1.5 block text-[13px] font-medium text-[#4B5563]">
        {label}
        {required && <span className="ml-1 text-[#EF4444]">*</span>}
      </label>

      {/* INPUT */}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#D9E6DC] bg-white px-4 py-2.5 text-[14px] text-[#1F2937] outline-none transition focus:border-[#164A41] focus:ring-1 focus:ring-[#164A41]"
      />
    </div>
  );
};

export default FormInput;