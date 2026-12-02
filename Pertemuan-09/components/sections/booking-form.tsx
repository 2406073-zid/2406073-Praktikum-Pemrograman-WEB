"use client";

import { useState } from "react";
import { Check, ChevronDown, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { waLink } from "@/lib/wa";

const serviceOptions = [
  "Mandi & blow dry",
  "Potong bulu & styling",
  "Vaksin & cek kesehatan",
  "Penitipan harian",
  "Konsultasi perilaku",
  "Belum tahu, minta saran",
];

const timeOptions = [
  "09.00",
  "10.00",
  "11.00",
  "13.00",
  "14.00",
  "15.00",
  "16.00",
  "17.00",
];

const selectClass =
  "h-11 w-full appearance-none rounded-[var(--radius)] border border-input bg-card px-3.5 pr-9 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function BookingForm() {
  const [name, setName] = useState("");
  const [pet, setPet] = useState("Anjing");
  const [service, setService] = useState(serviceOptions[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeOptions[1]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Tulis nama panggilanmu, minimal dua huruf.";
    }
    if (!date) {
      nextErrors.date = "Pilih tanggal kedatangan.";
    } else if (date < today) {
      nextErrors.date = "Tanggalnya sudah lewat. Pilih hari lain.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setDone(true);
    }
  };

  const message = waLink(
    `Halo Bulu, saya ${name || "(nama)"} ingin memesan ${service} untuk ${pet} pada ${date || "(tanggal)"} pukul ${time}. Mohon dikonfirmasi.`,
  );

  if (done) {
    return (
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-6" aria-hidden="true" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em]">
            Jadwalnya kami catat.
          </h3>
          <p className="mt-3 max-w-sm leading-relaxed text-foreground/90">
            Kirim ringkasan ini lewat WhatsApp supaya tim kami bisa mengunci
            slotnya. Konfirmasi biasanya dalam satu jam kerja.
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="grid gap-4 bg-card p-6 sm:grid-cols-2">
            <div>
              <dt className="text-[13px] text-muted-foreground">Nama</dt>
              <dd className="mt-1 font-medium">{name}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted-foreground">Hewan</dt>
              <dd className="mt-1 font-medium">{pet}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted-foreground">Layanan</dt>
              <dd className="mt-1 font-medium">{service}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted-foreground">Waktu</dt>
              <dd className="mt-1 font-medium">
                {date} · {time}
              </dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild size="lg">
              <a href={message} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" aria-hidden="true" />
                Kirim ke WhatsApp
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setDone(false)}
            >
              Ubah jadwal
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h3 className="max-w-[15ch] font-display text-2xl font-semibold leading-[1.08] tracking-[-0.02em]">
          Pilih jam, kami siapkan airnya.
        </h3>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-foreground/90">
          Isi empat hal ini. Tidak perlu bayar di muka. Pembayaran dilakukan
          setelah sesi selesai.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="lg:col-span-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="nama">Nama panggilan</Label>
            <Input
              id="nama"
              name="nama"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Misalnya Rani"
              autoComplete="name"
              className="mt-2"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "nama-error" : undefined}
            />
            {errors.name && (
              <p id="nama-error" role="alert" className="mt-1.5 text-[13px] text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="hewan">Hewan</Label>
            <div className="relative mt-2">
              <select
                id="hewan"
                name="hewan"
                value={pet}
                onChange={(event) => setPet(event.target.value)}
                className={selectClass}
              >
                <option>Anjing</option>
                <option>Kucing</option>
                <option>Lainnya</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="layanan">Layanan</Label>
            <div className="relative mt-2">
              <select
                id="layanan"
                name="layanan"
                value={service}
                onChange={(event) => setService(event.target.value)}
                className={selectClass}
              >
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="tanggal">Tanggal</Label>
            <Input
              id="tanggal"
              name="tanggal"
              type="date"
              min={today}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="mt-2"
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "tanggal-error" : undefined}
            />
            {errors.date && (
              <p
                id="tanggal-error"
                role="alert"
                className="mt-1.5 text-[13px] text-destructive"
              >
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="jam">Jam</Label>
            <div className="relative mt-2">
              <select
                id="jam"
                name="jam"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                className={selectClass}
              >
                {timeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
          Catat jadwal
        </Button>
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          Senin tutup. Untuk hari libur, kami hubungi lewat WhatsApp.
        </p>
      </form>
    </div>
  );
}
