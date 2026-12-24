import { useRef, useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function IdentityForm({ identity, onSubmit, onBack }) {
  const [nama, setNama] = useState(identity.nama);
  const [email, setEmail] = useState(identity.email);
  const [errors, setErrors] = useState({});
  const namaRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (nama.trim().length < 2) nextErrors.nama = 'Masukkan nama minimal 2 karakter.';
    if (!EMAIL_PATTERN.test(email.trim())) nextErrors.email = 'Masukkan alamat email yang valid.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      (nextErrors.nama ? namaRef : emailRef).current?.focus();
      return;
    }
    onSubmit({ nama: nama.trim(), email: email.trim() });
  };

  return (
    <div>
      <span className="inline-flex rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary-dark">
        HAMPIR SELESAI
      </span>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        Siapa yang akan menerima hasil ini?
      </h1>
      <p className="mt-2 text-sm text-muted sm:text-base">
        Isi nama dan email dulu, lalu hasil gaya belajarmu akan langsung ditampilkan.
      </p>

      <form noValidate onSubmit={handleSubmit} className="card-shadow mt-8 rounded-3xl border border-line bg-surface p-6 sm:p-9">
        <div>
          <label htmlFor="nama" className="block text-sm font-semibold text-ink">Nama</label>
          <input
            ref={namaRef}
            id="nama"
            name="nama"
            type="text"
            autoComplete="name"
            placeholder="Nama lengkap"
            value={nama}
            onChange={(e) => {
              setNama(e.target.value);
              if (errors.nama) setErrors((prev) => ({ ...prev, nama: undefined }));
            }}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? 'nama-error' : undefined}
            className={`mt-2 w-full rounded-xl border bg-canvas/50 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-surface ${
              errors.nama ? 'border-danger' : 'border-line focus:border-primary'
            }`}
          />
          {errors.nama && (
            <p id="nama-error" role="alert" className="mt-2 text-xs font-medium text-danger">{errors.nama}</p>
          )}
        </div>

        <div className="mt-5">
          <label htmlFor="email" className="block text-sm font-semibold text-ink">Email</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : 'identity-note'}
            className={`mt-2 w-full rounded-xl border bg-canvas/50 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-surface ${
              errors.email ? 'border-danger' : 'border-line focus:border-primary'
            }`}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-2 text-xs font-medium text-danger">{errors.email}</p>
          )}
        </div>

        <p id="identity-note" className="mt-5 rounded-xl bg-primary-soft/70 px-4 py-3 text-xs leading-relaxed text-primary-dark">
          Nama dan email hanya dipakai untuk menampilkan hasil di halaman ini. Tidak disimpan dan tidak dikirim ke mana pun.
        </p>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-primary-dark active:translate-y-0"
        >
          Lihat Hasil
        </button>
      </form>

      <div className="mt-5">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          ← Kembali ke Pertanyaan 8
        </button>
      </div>
    </div>
  );
}
