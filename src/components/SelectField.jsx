/**
 * Reusable Select Field Component
 * Props:
 * - label: label untuk select
 * - name: nama select
 * - value: nilai yang dipilih
 * - onChange: handler ketika nilai berubah
 * - options: array of {value, label}
 * - errors: array of error messages
 */

export default function SelectField({
  label,
  name,
  value,
  onChange,
  onBlur,
  options,
  errors,
}) {
  const hasError = errors && errors.length > 0;

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        <span className="required-mark">*</span>
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`form-select ${hasError ? 'input-error' : ''}`}
      >
        <option value="">-- Pilih {label.toLowerCase()} --</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hasError && (
        <div className="error-container">
          {errors.map((error, idx) => (
            <div key={idx} className="error-message">
              ✗ {error}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
