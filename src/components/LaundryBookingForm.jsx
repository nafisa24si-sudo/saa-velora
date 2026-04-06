import { useState } from 'react';
import InputField from './InputField';
import SelectField from './SelectField';
import config from './laundryConfig';
import './LaundryBookingForm.css';

const INITIAL_STATE = {
  nama_pelanggan: '',
  nomor_hp: '',
  berat_laundry: '',
  jenis_layanan: '',
  metode_pembayaran: '',
};

const FIELDS = [
  { type: 'input', name: 'nama_pelanggan', label: 'Nama Pelanggan', placeholder: 'Contoh: Budi Santoso' },
  { type: 'input', name: 'nomor_hp', label: 'Nomor HP', placeholder: 'Contoh: 081234567890', inputType: 'tel' },
  { type: 'input', name: 'berat_laundry', label: 'Berat Laundry (kg)', placeholder: 'Contoh: 5.5', inputType: 'number' },
  { type: 'select', name: 'jenis_layanan', label: 'Jenis Layanan', optionKey: 'jenis_layanan' },
  { type: 'select', name: 'metode_pembayaran', label: 'Metode Pembayaran', optionKey: 'metode_pembayaran' },
];

export default function LaundryBookingForm() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState(Object.keys(INITIAL_STATE).reduce((a, k) => ({ ...a, [k]: [] }), {}));
  const [touched, setTouched] = useState(Object.keys(INITIAL_STATE).reduce((a, k) => ({ ...a, [k]: false }), {}));
  const [hasil, setHasil] = useState(null);

  const handleChange = function(e) {
    const { name, value } = e.target;
    setFormData(function(p) { return { ...p, [name]: value }; });
    if (touched[name]) {
      setErrors(function(p) { return { ...p, [name]: config.validateField(name, value) }; });
    }
  };

  const handleBlur = function(e) {
    const { name, value } = e.target;
    setTouched(function(p) { return { ...p, [name]: true }; });
    setErrors(function(p) { return { ...p, [name]: config.validateField(name, value) }; });
  };

  const handleSubmit = function(e) {
    e.preventDefault();
    const newErrors = Object.keys(formData).reduce(function(a, k) { return { ...a, [k]: config.validateField(k, formData[k]) }; }, {});
    setErrors(newErrors);
    if (Object.values(newErrors).every(function(e) { return e.length === 0; })) {
      const totalBiaya = config.hitungTotalBiaya(formData);
      const estimasiWaktu = config.getEstimasiWaktu(formData.jenis_layanan);
      setHasil({
        ...formData,
        totalBiaya,
        estimasiWaktu,
        tanggalBooking: new Date().toLocaleDateString('id-ID'),
        jamBooking: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        nomorReferensi: `LDR${Date.now().toString().slice(-6)}`,
      });
    }
  };

  const handleReset = function() {
    setFormData(INITIAL_STATE);
    setErrors(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: [] }; }, {}));
    setTouched(Object.keys(INITIAL_STATE).reduce(function(a, k) { return { ...a, [k]: false }; }, {}));
    setHasil(null);
  };

  const isFormValid = Object.keys(formData).every(function(k) {
    const fieldErrors = config.validateField(k, formData[k]);
    return fieldErrors.length === 0 && formData[k] !== '';
  }) && Object.values(touched).every(function(t) { return t === true; });

  return (
    <div className="laundry-container">
      <div className="form-header">
        <h1>🧺 Booking Laundry - Zona Laundry</h1>
        <p>Pesan layanan laundry Anda dengan mudah dan cepat</p>
      </div>

      <form onSubmit={handleSubmit} className="booking-form">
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
              options={config.LAUNDRY_OPTIONS[field.optionKey]}
              errors={touched[field.name] ? errors[field.name] : []}
            />
          );
        })}
        {isFormValid && <button type="submit" className="submit-button">Pesan Sekarang</button>}
      </form>

      {hasil && (
        <div className="hasil-container">
          <div className="hasil-header">
            <h2>✅ Booking Berhasil!</h2>
            <p>Terima kasih telah memesan layanan Zona Laundry</p>
          </div>

          <div className="hasil-section">
            <h3>📋 Detail Pemesanan</h3>
            {[
              { label: 'Nama Pelanggan:', value: hasil.nama_pelanggan },
              { label: 'Nomor HP:', value: hasil.nomor_hp },
              { label: 'Berat Laundry:', value: `${hasil.berat_laundry} kg` },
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
            <h3>💳 Layanan & Pembayaran</h3>
            {[
              {
                label: 'Jenis Layanan:',
                value: config.LAUNDRY_OPTIONS.jenis_layanan.find(function(o) { return o.value === hasil.jenis_layanan; })?.label,
              },
              { label: 'Metode Pembayaran:', value: config.LAUNDRY_OPTIONS.metode_pembayaran.find(function(o) { return o.value === hasil.metode_pembayaran; })?.label },
              { label: 'Total Biaya:', value: `Rp ${hasil.totalBiaya.toLocaleString('id-ID')}` },
              { label: 'Estimasi Waktu:', value: hasil.estimasiWaktu },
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
            <h3>🆔 Informasi Referensi</h3>
            <div className="hasil-item">
              <span className="label">Nomor Referensi:</span>
              <span className="value-big">{hasil.nomorReferensi}</span>
            </div>
            <div className="hasil-item">
              <span className="label">Tanggal Booking:</span>
              <span className="value">{hasil.tanggalBooking}</span>
            </div>
            <div className="hasil-item">
              <span className="label">Jam Booking:</span>
              <span className="value">{hasil.jamBooking}</span>
            </div>
          </div>

          <div className="info-box">
            <p>
              <strong>ℹ️ Catatan:</strong> Silahkan catat nomor referensi Anda. Gunakan nomor ini saat mengambil laundry Anda di outlet Zona Laundry terdekat.
            </p>
          </div>

          <button type="button" onClick={handleReset} className="reset-button">
            Pesan Lagi
          </button>
        </div>
      )}
    </div>
  );
}
