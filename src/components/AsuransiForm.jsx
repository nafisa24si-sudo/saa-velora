import { useState } from 'react';
import InputField from './InputField';
import SelectField from './SelectField';
import config from './formConfig';
import './AsuransiForm.css';

const INITIAL_STATE = {
  namaLengkap: '',
  umur: '',
  pendapatanBulanan: '',
  jenisKerjaan: '',
  tipeKoverage: '',
};

const FIELDS = [
  { type: 'input', name: 'namaLengkap', label: 'Nama Lengkap', placeholder: 'Masukkan nama lengkap Anda' },
  { type: 'input', name: 'umur', label: 'Umur', inputType: 'number', placeholder: 'Masukkan umur Anda' },
  { type: 'input', name: 'pendapatanBulanan', label: 'Pendapatan Bulanan (Rp)', inputType: 'number', placeholder: 'Masukkan pendapatan bulanan' },
  { type: 'select', name: 'jenisKerjaan', label: 'Jenis Pekerjaan', optionKey: 'jenisKerjaan' },
  { type: 'select', name: 'tipeKoverage', label: 'Tipe Koverage', optionKey: 'tipeKoverage' },
];

export default function AsuransiForm() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: [] }; }, {}));
  const [touched, setTouched] = useState(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: false }; }, {}));
  const [hasil, setHasil] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(function(p) { return { ...p, [name]: value }; });
    if (touched[name]) {
      setErrors(function(p) { return { ...p, [name]: config.validateField(name, value) }; });
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched(function(p) { return { ...p, [name]: true }; });
    setErrors(function(p) { return { ...p, [name]: config.validateField(name, value) }; });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = Object.keys(formData).reduce(function(a, k) { return { ...a, [k]: config.validateField(k, formData[k]) }; }, {});
    setErrors(newErrors);
    if (Object.values(newErrors).every(function(e) { return e.length === 0; })) {
      setHasil({ ...formData, ...config.hitungPremi(formData), tanggalSubmit: new Date().toLocaleDateString('id-ID') });
    }
  }

  function handleReset() {
    setFormData(INITIAL_STATE);
    setErrors(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: [] }; }, {}));
    setTouched(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: false }; }, {}));
    setHasil(null);
  }

  const isFormValid = Object.keys(formData).every(function(k) {
    const fieldErrors = config.validateField(k, formData[k]);
    return fieldErrors.length === 0 && formData[k] !== '';
  }) && Object.values(touched).every(function(t) { return t === true; });

  return (
    <div className="asuransi-form-container">
      <div className="form-header">
        <h1>Kalkulator Asuransi Kesehatan</h1>
        <p>Isi data diri Anda untuk mengetahui premi asuransi kesehatan yang sesuai</p>
      </div>

      <form onSubmit={handleSubmit} className="asuransi-form">
        {FIELDS.map(function(field) {
          return field.type === 'input' ? (
            <InputField
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.inputType || 'text'}
              value={formData[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              errors={touched[field.name] ? errors[field.name] : []}
              placeholder={field.placeholder}
            />
          ) : (
            <SelectField
              key={field.name}
              label={field.label}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              options={config.FORM_OPTIONS[field.optionKey]}
              errors={touched[field.name] ? errors[field.name] : []}
            />
          );
        })}
        {isFormValid && <button type="submit" className="submit-button">Hitung Premi Asuransi</button>}
      </form>

      {hasil && (
        <div className="hasil-container">
          <h2>📋 Hasil Perhitungan Asuransi Kesehatan</h2>
          <div className="hasil-section">
            <h3>Data Diri</h3>
            {[
              { label: 'Nama Lengkap:', value: hasil.namaLengkap },
              { label: 'Umur:', value: `${hasil.umur} tahun` },
              { label: 'Pendapatan Bulanan:', value: `Rp ${parseInt(hasil.pendapatanBulanan).toLocaleString('id-ID')}` },
              { label: 'Jenis Pekerjaan:', value: config.FORM_OPTIONS.jenisKerjaan.find(function(o) { return o.value === hasil.jenisKerjaan; })?.label },
              { label: 'Tipe Koverage:', value: config.FORM_OPTIONS.tipeKoverage.find(function(o) { return o.value === hasil.tipeKoverage; })?.label },
            ].map(function(item, i) {
              return (
                <div key={i} className="hasil-item">
                  <span className="label">{item.label}</span>
                  <span className="value">{item.value}</span>
                </div>
              );
            })}
          </div>
          <div className="hasil-section">
            <h3>Perhitungan Premi</h3>
            {[
              { label: 'Premi Dasar:', value: `Rp ${hasil.basePremia.toLocaleString('id-ID')}` },
              { label: 'Faktor Umur:', value: `${hasil.faktorUmur}x` },
              { label: 'Faktor Pekerjaan:', value: `${hasil.faktorPekerjaan}x` },
            ].map(function(item, i) {
              return (
                <div key={i} className="hasil-item">
                  <span className="label">{item.label}</span>
                  <span className="value">{item.value}</span>
                </div>
              );
            })}
          </div>
          <div className="hasil-section highlight">
            <h3>💰 Premi Asuransi Bulanan</h3>
            <div className="hasil-item">
              <span className="label">Premi Bulanan:</span>
              <span className="value-big">Rp {hasil.premiBulanan.toLocaleString('id-ID')}</span>
            </div>
            <div className="hasil-item">
              <span className="label">Premi Tahunan:</span>
              <span className="value-big">Rp {hasil.premiTahunan.toLocaleString('id-ID')}</span>
            </div>
          </div>
          <div className="hasil-footer">
            <small>Tanggal pembuatan: {hasil.tanggalSubmit}</small>
          </div>
          <button type="button" onClick={handleReset} className="reset-button">Hitung Ulang</button>
        </div>
      )}
    </div>
  );
}
