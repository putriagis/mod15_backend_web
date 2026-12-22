// TODO: TP Soal 4 Bagian A - baca JWT_SECRET dari environment variable
export const JWT_EXPIRES_IN = '1d';
export const JWT_SECRET =
  process.env.JWT_SECRET ?? 'dev-secret-ganti-di-produksi';
