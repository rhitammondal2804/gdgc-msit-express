export default function Field({ label, ...inputProps }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...inputProps} />
    </label>
  );
}

export function SelectField({ label, options, ...selectProps }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...selectProps}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
