/**
 * Reusable Input Field Component dengan validasi
 * Props:
 * - label: label untuk input
 * - name: nama input
 * - value: nilai input
 * - onChange: handler ketika nilai berubah
 * - errors: array of error messages
 * - type: tipe input (text, number, email, dll)
 * - placeholder: placeholder text
 */

export default function InputField({
  label,
  name,
  value,
  onChange,
  onBlur,
  errors,
  type = 'text',
  placeholder = '',
}) {
  const hasError = errors && errors.length > 0;

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        <span className="required-mark">*</span>
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`form-input ${hasError ? 'input-error' : ''}`}
      />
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
