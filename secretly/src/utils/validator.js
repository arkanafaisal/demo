/**
 * Validator frontend & Assembler Error bersesuaian dengan skema Joi di Backend.
 * Mengembalikan objek pesan sederhana: { field, type }
 * di mana type hanyalah jenis umum seperti 'required', 'length', 'pattern', 'email', 'mismatch', 'invalid'
 * yang dipetakan langsung ke string terjemahan berisikan rentang hardcode.
 */

export function validateAuthInput({ type, username, password, confirmPassword, email }) {
  const isLogin = type === 'login';
  const isForgot = type === 'forgot';

  if (isForgot) {
    if (!email || !email.trim()) {
      return { field: 'email', type: 'required' };
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { field: 'email', type: 'email' };
    }
    return null;
  }

  // Validasi Identitas (Username atau Email jika mode login)
  if (!username || !username.trim()) {
    return { field: isLogin ? 'loginIdentifier' : 'username', type: 'required' };
  }

  if (isLogin && username.includes('@')) {
    if (username.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username.trim())) {
      return { field: 'email', type: 'email' };
    }
  } else {
    if (username.length < 3 || username.length > 20) {
      return { field: 'username', type: 'length' };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
      return { field: 'username', type: 'pattern' };
    }
  }

  // Validasi Password
  if (!password || !password.trim()) {
    return { field: 'password', type: 'required' };
  }
  if (password.length < 6 || password.length > 255) {
    return { field: 'password', type: 'length' };
  }

  // Validasi Confirm Password khusus Signup
  if (!isLogin) {
    if (!confirmPassword) {
      return { field: 'confirmPassword', type: 'required' };
    }
    if (password !== confirmPassword) {
      return { field: 'confirmPassword', type: 'mismatch' };
    }
  }

  return null;
}

export function validateMessageInput(message) {
  if (!message || !message.trim()) {
    return { field: 'message', type: 'required' };
  }
  if (message.length < 2 || message.length > 300) {
    return { field: 'message', type: 'length' };
  }
  if (message.split('\n').length > 10) {
    return { field: 'message', type: 'invalid' };
  }
  return null;
}

/**
 * Merakit pesan error akhir (Bilingual UI Message) dari objek { field, type }
 * (baik dari validator frontend maupun respons Joi / Controller di backend),
 * serta mendukung terjemahan otomatis berdasarkan status code murni (res.sendStatus).
 */
export function assembleErrorMessage(error, t, status = null, fallback = null) {
  // 1. Jika error merupakan objek sederhana { field, type }
  if (error && typeof error === 'object' && error.field) {
    const { field, type } = error;
    const f = String(field).toLowerCase();
    const tp = String(type).toLowerCase();

    // Kasus autentikasi & kredensial
    if (f === 'credentials' && tp === 'incorrect') {
      return t('loginFailed') || 'Login gagal. Periksa kembali nama pengguna dan kata sandi Anda.';
    }
    if (f === 'currentpassword' && tp === 'incorrect') {
      return t('wrongCurrentPassword') || 'Kata sandi lama (saat ini) salah.';
    }

    // Kasus duplikat data (409 Conflict)
    if (tp === 'duplicate') {
      if (f === 'email') return t('emailDuplicate') || 'Alamat email sudah terdaftar sebelumnya.';
      return t('registerDuplicate') || 'Nama pengguna sudah terpakai. Pilih nama lain.';
    }

    // Kasus bad words (filter kata kotor)
    if (tp === 'badwords') {
      return t('registerBadWords') || 'Nama pengguna mengandung kata-kata tidak pantas.';
    }

    // Kasus input validasi field standar
    if (f === 'loginidentifier') {
      if (tp === 'required') return t('valLoginIdentifierRequired') || 'Nama pengguna atau email wajib diisi.';
    }

    if (f === 'username') {
      if (tp === 'required') return t('valUsernameRequired');
      if (tp === 'length') return t('valUsernameLength');
      if (tp === 'pattern') return t('valUsernamePattern');
    }

    if (f === 'password' || f === 'oldpassword' || f === 'newpassword') {
      if (tp === 'required') return t('valPasswordRequired');
      if (tp === 'length') return t('valPasswordLength');
    }

    if (f === 'confirmpassword') {
      if (tp === 'required') return t('valPasswordRequired');
      if (tp === 'mismatch') return t('passwordMismatch') || 'Kata sandi konfirmasi tidak cocok.';
    }

    if (f === 'email') {
      if (tp === 'required') return t('valEmailRequired');
      if (tp === 'email' || tp === 'length') return t('valEmailInvalid');
    }

    if (f === 'message') {
      if (tp === 'required') return t('valMessageRequired');
      if (tp === 'length') return t('valMessageLength');
      if (tp === 'invalid') return t('errMessageMaxLines');
    }

    if (f === 'bio' && tp === 'invalid') {
      return t('errBioMaxLines');
    }

    if (f === 'token') {
      return t('errInvalidToken') || t('tokenInvalid');
    }

    return t('errInvalidInput') || 'Format input tidak valid.';
  }

  // 2. Jika error adalah string key langsung (atau pesan fallback teks dari API)
  if (error && typeof error === 'string') {
    // Abaikan string default dari res.sendStatus jika tidak spesifik
    const ignoreList = ['ok', 'created', 'bad request', 'unauthorized', 'forbidden', 'not found', 'conflict', 'too many requests', 'internal server error', 'server error', 'format response tidak valid dari server.'];
    if (!ignoreList.includes(error.toLowerCase())) {
      return t(error) || error;
    }
  }

  // 3. Pembangunan pesan berdasarkan HTTP Status Code murni dari server (ketika backend memakai res.sendStatus)
  if (status) {
    if (status === 401) return t('wrongCurrentPassword') || 'Kata sandi tidak sesuai atau kredensial salah.';
    if (status === 403) return t('tokenInvalid') || 'Akses ditolak atau token kedaluwarsa.';
    if (status === 404) return t('userNotFound') || t('oopsNotFound') || 'Data pengguna tidak ditemukan.';
    if (status === 409) return t('registerDuplicate') || 'Data sudah dipakai.';
    if (status === 429) return t('tooManyRequests') || 'Terlalu banyak permintaan. Mohon tunggu sebentar.';
    if (status >= 500) return t('serverErrorMsg') || t('connectionError') || 'Terjadi kesalahan pada server.';
  }

  return fallback || (error && typeof error === 'object' ? null : error) || t('errInvalidInput') || null;
}
