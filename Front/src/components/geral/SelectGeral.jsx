export default function SelectGeral({ id, label, value, onChange, required, options }) {
  return (
    <div className="flex flex-col">
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        className="border bg-white border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
