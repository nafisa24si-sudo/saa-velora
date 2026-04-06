// Laundry Booking Configuration

const LAUNDRY_OPTIONS = {
  jenis_layanan: [
    { value: 'cuci_kering', label: 'Cuci Kering - Rp 8.000/kg' },
    { value: 'cuci_setrika', label: 'Cuci + Setrika - Rp 12.000/kg' },
    { value: 'express', label: 'Express - Rp 15.000/kg' },
  ],
  metode_pembayaran: [
    { value: 'cash', label: 'Cash' },
    { value: 'transfer', label: 'Transfer Bank' },
    { value: 'ewallet', label: 'E-Wallet (OVO/DANA)' },
  ],
};

const HARGA_LAYANAN = {
  cuci_kering: 8000,
  cuci_setrika: 12000,
  express: 15000,
};

function validateField(name, value) {
  if (name === 'nama_pelanggan') {
    if (!value.trim()) {
      return ['Nama pelanggan wajib diisi'];
    }
    if (/\d/.test(value)) {
      return ['Nama tidak boleh mengandung angka'];
    }
    if (value.trim().length < 3) {
      return ['Nama minimal 3 karakter'];
    }
    return [];
  }
  if (name === 'nomor_hp') {
    if (!value.trim()) {
      return ['Nomor HP wajib diisi'];
    }
    if (!/^\d+$/.test(value)) {
      return ['Nomor HP hanya boleh angka'];
    }
    if (value.length < 10) {
      return ['Nomor HP minimal 10 digit'];
    }
    if (value.length > 12) {
      return ['Nomor HP maksimal 12 digit'];
    }
    return [];
  }
  if (name === 'berat_laundry') {
    if (!value) {
      return ['Berat laundry wajib diisi'];
    }
    if (isNaN(parseFloat(value))) {
      return ['Berat harus berupa angka'];
    }
    if (parseFloat(value) <= 0) {
      return ['Berat harus lebih dari 0 kg'];
    }
    if (parseFloat(value) > 100) {
      return ['Berat maksimal 100 kg'];
    }
    return [];
  }
  // Untuk dropdown, hanya validasi required
  if (!value) {
    return [`${name.replace(/_/g, ' ')} wajib dipilih`];
  }
  return [];
}

function hitungTotalBiaya(formData) {
  const berat = parseFloat(formData.berat_laundry);
  const harga = HARGA_LAYANAN[formData.jenis_layanan];
  return Math.round(berat * harga);
}

function getEstimasiWaktu(jenis_layanan) {
  if (jenis_layanan === 'cuci_kering') {
    return '2-3 hari';
  }
  if (jenis_layanan === 'cuci_setrika') {
    return '3-4 hari';
  }
  if (jenis_layanan === 'express') {
    return '1 hari';
  }
  return '-';
}

export default {
  LAUNDRY_OPTIONS,
  HARGA_LAYANAN,
  validateField,
  hitungTotalBiaya,
  getEstimasiWaktu,
};
