
const TextInput = ({
  placeholder,
  value,
  onChange,
  type = "text",
  className = "",
  multiline = false,
  options = [],
}: any) => {
  const styles = `
    w-full
    bg-[#34353a]
    text-white
    placeholder:text-[#a1a1aa]
    border border-[#36373d]
    rounded-md
    p-1.5
    focus:outline-none
    focus:border-purple-500
    transition-colors
    text-sm
    ${className}
  `;

if (options.length > 0) {
  return (
    <select
      value={value ?? ""}
      onChange={onChange}
      className={`${styles} font-normal `}
    >
      <option value="" disabled hidden>
        {placeholder}
      </option>

      {options.map((item: string) => (
        <option
          key={item}
          value={item}
          className="bg-[#34353a] text-white font-normal"
        >
          {item}
        </option>
      ))}
    </select>
  );
}
  return multiline ? (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
       style={{ resize: "none" }}
      className={`${styles} min-h-30 resize-y`}
    />
  ) : (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={styles}
    />
  );
};

export default TextInput;
