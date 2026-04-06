// Validation rules dan constants

const FORM_OPTIONS = {
  jenisKerjaan: [
    { value: 'karyawan', label: 'Karyawan Swasta' },
    { value: 'pns', label: 'Pegawai Negeri' },
    { value: 'wiraswasta', label: 'Wiraswasta' },
    { value: 'freelancer', label: 'Freelancer' },
  ],
  tipeKoverage: [
    { value: 'basic', label: 'Paket Basic - Rp 50.000/bulan' },
    { value: 'standard', label: 'Paket Standard - Rp 100.000/bulan' },
    { value: 'premium', label: 'Paket Premium - Rp 200.000/bulan' },
  ],
};

const PREMIA_CONFIG = {
  hargaDasar: { basic: 50000, standard: 100000, premium: 200000 },
  faktorUmur: [
    { min: 50, faktor: 1.5 },
    { min: 40, faktor: 1.3 },
    { min: 30, faktor: 1.1 },
  ],
  faktorPekerjaan: {
    karyawan: 1.0,
    pns: 0.9,
    wiraswasta: 1.2,
    freelancer: 1.3,
  },
};

function validateField(name, value) {
  if (name === 'namaLengkap') {
    if (!value.trim()) {
      return ['Nama lengkap wajib diisi'];
    }
    if (/\d/.test(value)) {
      return ['Nama tidak boleh mengandung angka'];
    }
    if (value.length < 3) {
      return ['Nama minimal 3 karakter'];
    }
    return [];
  }
  if (name === 'umur') {
    if (!value) {
      return ['Umur wajib diisi'];
    }
    if (isNaN(parseInt(value))) {
      return ['Umur harus berupa angka'];
    }
    if (parseInt(value) < 18) {
      return ['Umur minimal 18 tahun'];
    }
    if (parseInt(value) > 75) {
      return ['Umur maksimal 75 tahun'];
    }
    return [];
  }
  if (name === 'pendapatanBulanan') {
    if (!value) {
      return ['Pendapatan bulanan wajib diisi'];
    }
    if (isNaN(parseInt(value))) {
      return ['Pendapatan harus berupa angka'];
    }
    if (parseInt(value) < 1000000) {
      return ['Pendapatan minimal Rp 1.000.000'];
    }
    if (parseInt(value) > 500000000) {
      return ['Pendapatan maksimal Rp 500.000.000'];
    }
    return [];
  }
  // Untuk dropdown, hanya validasi required
  if (!value) {
    return [`${name} wajib dipilih`];
  }
  return [];
}

function hitungUmurFaktor(umur) {
  const umurNum = parseInt(umur);
  for (let i = 0; i < PREMIA_CONFIG.faktorUmur.length; i++) {
    const item = PREMIA_CONFIG.faktorUmur[i];
    if (umurNum >= item.min) {
      return item.faktor;
    }
  }
  return 1;
}

function hitungPremi(formData) {
  const basePremia = PREMIA_CONFIG.hargaDasar[formData.tipeKoverage];
  const faktorUmur = hitungUmurFaktor(formData.umur);
  const faktorPekerjaan = PREMIA_CONFIG.faktorPekerjaan[formData.jenisKerjaan];
  const premi = basePremia * faktorUmur * faktorPekerjaan;

  return {
    basePremia,
    faktorUmur,
    faktorPekerjaan,
    premiBulanan: Math.round(premi),
    premiTahunan: Math.round(premi * 12),
  };
}

export default {
  FORM_OPTIONS,
  PREMIA_CONFIG,
  validateField,
  hitungUmurFaktor,
  hitungPremi,
};
