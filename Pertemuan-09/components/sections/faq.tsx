import { MessageCircle } from "lucide-react";

import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { waLink } from "@/lib/wa";

const faqs = [
  {
    question: "Berapa biaya adopsi?",
    answer:
      "Tidak ada biaya adopsi. Kami hanya meminta penggantian biaya vaksin dan steril yang sudah kami keluarkan, maksimal Rp 350.000, lengkap dengan bukti dari dokter hewan mitra.",
  },
  {
    question: "Apa syarat membawa pulang anjing?",
    answer:
      "KTP, konfirmasi tempat tinggal yang mengizinkan hewan, dan persetujuan semua anggota rumah. Kalau kamu menyewa, kami minta izin tertulis dari pemilik. Sebelum dibawa pulang, ada dua kali janji temu supaya kalian sempat saling kenal.",
  },
  {
    question: "Apakah semua hewan sudah divaksin?",
    answer:
      "Semua hewan yang masuk karantina diperiksa dokter hewan mitra. Vaksin pertama dan steril untuk yang sudah dewasa termasuk dalam proses adopsi. Buku vaksin dibawa pulang, dan kami ingatkan jadwal vaksin berikutnya lewat WhatsApp.",
  },
  {
    question: "Bisa menitipkan kucing saat mudik?",
    answer:
      "Bisa, maksimal 14 hari. Kamar penitipan berpendingin dan setiap kucing dapat jadwal main sendiri. Bawa makanan yang biasa dimakan dan buku vaksin; vaksin wajib masih berlaku. Laporan foto dikirim setiap sore.",
  },
  {
    question: "Antar-jemput ke mana saja?",
    answer:
      "Gratis dalam radius 5 km dari Cihampelas. Di luar radius, biayanya Rp 10.000 per kilometer. Jadwal antar-jemput mengikuti slot layanan, jadi sebutkan alamat saat memesan.",
  },
  {
    question: "Bisa bayar pakai apa?",
    answer:
      "Tunai, QRIS, dan transfer BCA atau Mandiri. Untuk penitipan lebih dari tiga hari, kami minta DP 50% saat booking. Semua pembayaran mendapat struk, termasuk yang lewat WhatsApp.",
  },
];

export function FaqSection() {
  return (
    <section
      id="tanya"
      aria-labelledby="tanya-title"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2
            id="tanya-title"
            className="max-w-[12ch] font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            Yang sering ditanyakan.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-foreground/90">
            Kalau jawabannya belum ada di sini, tulis saja. Yang menjawab
            adalah orang yang sama yang memandikan hewanmu.
          </p>
          <a
            href={waLink("Halo Bulu, saya mau tanya sesuatu.")}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Tanya lewat WhatsApp
          </a>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={0.08}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
