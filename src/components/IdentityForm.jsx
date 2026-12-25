import { useEffect, useRef, useState } from 'react';
import { WarningIcon } from './icons.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FieldError({ id, children }) {
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-2 text-sm font-medium text-danger">
      <WarningIcon className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

export default function IdentityForm({ identity, onSubmit, onBack }) {
  const [nama, setNama] = useState(identity.nama);
  const [email, setEmail] = useState(identity.email);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);
  const namaRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!nama.trim()) next.nama = 'Nama belum diisi. Tulis nama panggilanmu.';
    if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Email belum benar. Contoh: nama@email.com';

    setErrors(next);
    if (next.nama || next.email) {
      (next.nama ? namaRef : emailRef).current?.focus();
      return;
    }
    onSubmit({ nama: nama.trim(), email: email.trim() });
  };

  const inputClass = (bad) =>
    `mt-2 h-12 w-full rounded-sm bg-surface px-4 text-ink placeholder:text-muted ${
      bad ? 'border-2 border-danger' : 'border-[1.5px] border-control'
    }`;

  return (
    <div>
      <h1 ref={titleRef} tabIndex={-1} className="t-h2 outline-none focus:outline-none">
        Satu langkah lagi.
      </h1>
      <p className="mt-3 text-lg text-muted">Isi nama dan emailmu untuk membuka hasilnya.</p>

      <form noValidate onSubmit={handleSubmit} className="mt-8">
        <div>
          <label htmlFor="nama" className="block font-semibold">
            Nama
          </label>
          <input
            ref={namaRef}
            id="nama"
            name="nama"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="Nama panggilanmu"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? 'nama-error' : undefined}
            className={inputClass(errors.nama)}
          />
          {errors.nama && <FieldError id="nama-error">{errors.nama}</FieldError>}
        </div>

        <div className="mt-5">
          <label htmlFor="email" className="block font-semibold">
            Email
          </label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : 'identity-note'}
            className={inputClass(errors.email)}
          />
          {errors.email && <FieldError id="email-error">{errors.email}</FieldError>}
        </div>

        <p id="identity-note" className="mt-5 text-sm text-muted">
          Hanya dipakai untuk menampilkan namamu di halaman hasil. Tidak disimpan dan tidak dikirim ke mana pun.
        </p>

        <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
          Lihat Hasil Gaya Belajarku
        </button>
      </form>

      <button type="button" onClick={onBack} className="btn btn-text mt-4 -ml-2">
        Kembali ke soal 8
      </button>
    </div>
  );
}
