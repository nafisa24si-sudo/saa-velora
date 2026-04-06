export default function InputField({ label, name, value, onChange, onBlur, errors, type = 'text', placeholder }) {
  const hasError = errors && errors.length > 0;
  const isValid = value && !hasError;

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        <span className="required-mark">*</span>
      </label>
      <div className="input-wrapper">
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`form-input ${hasError ? 'input-error' : ''} ${isValid ? 'input-valid' : ''}`}
        />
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
