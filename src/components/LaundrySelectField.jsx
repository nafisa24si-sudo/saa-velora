export default function SelectField({ label, name, value, onChange, onBlur, options, errors }) {
  const hasError = errors && errors.length > 0;
  const isValid = value && !hasError;

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        <span className="required-mark">*</span>
      </label>
      <div className="input-wrapper">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`form-select ${hasError ? 'input-error' : ''} ${isValid ? 'input-valid' : ''}`}
        >
          <option value="">-- Pilih {label.toLowerCase()} --</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {isValid && <span className="valid-icon">✓</span>}
      </div>
      {hasError && (
        <div className="error-message">
          ⚠ {errors[0]}
        </div>
      )}
    </div>
  );
}
