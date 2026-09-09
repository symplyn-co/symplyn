import Select from "react-select";

type Option = {
  value: string;
  label: string;
};

type Props = {
  options: Option[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export default function CustomSelect({
  options,
  value,
  placeholder,
  onChange,
}: Props) {
  return (
    <Select
      options={options}
      isSearchable={false}
      placeholder={placeholder}
      value={options.find((o) => o.value === value) ?? null}
      onChange={(option) => onChange(option?.value ?? "")}
      styles={{
        control: (base, state) => ({
          ...base,
          minHeight: 50,
          borderRadius: 18,
          borderColor: state.isFocused ? "rgba(91,94,244,.6)" : "var(--border)",
          boxShadow: state.isFocused ? "0 0 0 4px rgba(91,94,244,.12)" : "none",
          background: "var(--surface)",
          paddingInline: 8,
          transition: "all .25s ease",
          "&:hover": {
            borderColor: "rgba(91,94,244,.4)",
          },
        }),

        valueContainer: (base) => ({
          ...base,
          padding: "0 8px",
        }),

        indicatorSeparator: () => ({
          display: "none",
        }),

        dropdownIndicator: (base) => ({
          ...base,
          color: "var(--text2)",
        }),

       placeholder: (base) => ({
  ...base,
  color: 'var(--text2)',
  fontSize: '0.90rem',
}),

        singleValue: (base) => ({
  ...base,
  color: 'var(--text)',
  fontWeight: 400, // or 450 if your font supports it
  fontSize: '0.90rem',
}),

        menu: (base) => ({
          ...base,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(15,23,42,.12)",
          border: "1px solid var(--border)",
          zIndex: 9999,
        }),

        menuList: (base) => ({
  ...base,
  padding: 6,
  maxHeight: 240,
}),

     option: (base, state) => ({
  ...base,
  fontSize: '0.85rem',
  fontWeight: 400,
  borderRadius: 10,
  padding: '10px 14px',
  marginBottom: 2,
  cursor: 'pointer',
  background: state.isSelected
    ? 'var(--accent)'
    : state.isFocused
    ? 'rgba(91,94,244,.08)'
    : '#fff',
  color: state.isSelected ? '#fff' : 'var(--text)',
}),
      }}
    />
  );
}
