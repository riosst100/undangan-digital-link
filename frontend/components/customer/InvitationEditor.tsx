"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  deleteInvitation,
  saveInvitationContent,
  setInvitationPublished,
  updateInvitationSlug,
  uploadPhoto,
  uploadSong,
  MAX_SONG_MB,
} from "@/lib/api/customer-invitations";
import { slugify } from "@/lib/slug";
import type { EditableInvitation, EventType, InvitationContent } from "@/types/customer-invitation";
import { CARD, DANGER, INPUT, PRIMARY, SECONDARY, STATUS_LABEL } from "@/lib/ui";

type Couple = NonNullable<InvitationContent["couple"]>;
type FormState = InvitationContent & { couple: Couple };

const EMPTY_COUPLE: Couple = {
  groom_name: "", groom_nickname: null, groom_parents: null, groom_bio: null, groom_photo_media_id: null, groom_photo_url: null,
  bride_name: "", bride_nickname: null, bride_parents: null, bride_bio: null, bride_photo_media_id: null, bride_photo_url: null,
};

const EVENT_TYPES: Record<EventType, string> = {
  akad: "Akad / Pemberkatan",
  resepsi: "Resepsi",
  engagement: "Lamaran",
  other: "Lainnya",
};

const PEOPLE = [
  { key: "groom", label: "Mempelai pria", parents: "Putra dari Bapak … & Ibu …" },
  { key: "bride", label: "Mempelai wanita", parents: "Putri dari Bapak … & Ibu …" },
] as const;

const MAX = { events: 10, story: 30, gallery: 30, gifts: 10 };

const message = (err: unknown) =>
  err instanceof TypeError || !(err instanceof Error) ? "Tidak dapat terhubung ke server. Coba lagi." : err.message;

const NO_MUSIC: InvitationContent["music"] = { media_id: null, url: null, name: null };

function toForm(content: InvitationContent): FormState {
  return { ...content, couple: content.couple ?? EMPTY_COUPLE, music: content.music ?? NO_MUSIC };
}

function Field({
  label, value, onChange, multiline = false, ...props
}: {
  label: string;
  value: string | null;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  inputMode?: "numeric";
}) {
  const shared = { maxLength: 255, ...props, value: value ?? "", className: `${INPUT} mt-1.5` };
  return (
    <label className="block min-w-0 text-sm font-medium text-ink">
      {label}
      {props.required ? <span aria-hidden className="text-red-700"> *</span> : null}
      {multiline ? (
        <textarea {...shared} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...shared} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

const SECTIONS = [
  { id: "mempelai", label: "Mempelai" },
  { id: "acara", label: "Acara" },
  { id: "cerita", label: "Cerita" },
  { id: "galeri", label: "Galeri" },
  { id: "tanda-kasih", label: "Tanda Kasih" },
  { id: "musik", label: "Musik" },
];

function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${CARD} scroll-mt-48 space-y-5 sm:scroll-mt-36`}>
      <div>
        <h2 className="text-lg font-bold tracking-tight text-ink">{title}</h2>
        {hint ? <p className="mt-1 text-sm text-stone">{hint}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** One entry of a repeatable list, with reorder and remove controls. */
function Item({
  label, index, count, onMove, onRemove, children,
}: {
  label: string;
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <div role="group" aria-label={`${label} ${index + 1}`} className="space-y-4 rounded-2xl border border-line bg-canvas/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-stone">{label} {index + 1}</p>
        <div className="flex">
          <button type="button" aria-label="Naikkan" disabled={index === 0} onClick={() => onMove(index - 1)} className="size-11 rounded-full hover:bg-black/5 disabled:opacity-30">↑</button>
          <button type="button" aria-label="Turunkan" disabled={index === count - 1} onClick={() => onMove(index + 1)} className="size-11 rounded-full hover:bg-black/5 disabled:opacity-30">↓</button>
          <button type="button" onClick={onRemove} className={DANGER}>Hapus</button>
        </div>
      </div>
      {children}
    </div>
  );
}

function PhotoField({
  label, url, disabled, onPick, onRemove,
}: {
  label: string;
  url: string | null;
  disabled: boolean;
  onPick: (file: File) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-4">
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt={label} className="size-20 shrink-0 rounded-2xl object-cover ring-1 ring-line" />
      ) : (
        <div aria-hidden className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-line bg-mist text-pebble">+</div>
      )}
      <div className="flex flex-wrap gap-2">
        <label className={`${SECONDARY} cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-deep ${disabled ? "opacity-60" : ""}`}>
          {url ? `Ganti ${label.toLowerCase()}` : `Pilih ${label.toLowerCase()}`}
          <input
            type="file"
            accept="image/*"
            disabled={disabled}
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onPick(file);
            }}
          />
        </label>
        {url ? <button type="button" onClick={onRemove} className={DANGER}>Hapus</button> : null}
      </div>
    </div>
  );
}

function moved<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export function InvitationEditor({ invitation }: { invitation: EditableInvitation }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => toForm(invitation.content));
  const [slug, setSlug] = useState(invitation.slug);
  const [savedSlug, setSavedSlug] = useState(invitation.slug);
  const [saved, setSaved] = useState(() => JSON.stringify(toForm(invitation.content)));
  const [status, setStatus] = useState(invitation.status);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const dirty = JSON.stringify(form) !== saved || slug !== savedSlug;
  const locked = busy || uploading !== null;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function patch(change: (prev: FormState) => Partial<FormState>) {
    setNotice(null);
    setForm((prev) => ({ ...prev, ...change(prev) }));
  }
  const setCouple = (values: Partial<Couple>) => patch((prev) => ({ couple: { ...prev.couple, ...values } }));

  function setRow<K extends "events" | "gallery" | "gifts">(key: K, index: number, values: Partial<FormState[K][number]>) {
    patch((prev) => ({ [key]: prev[key].map((row, i) => (i === index ? { ...row, ...values } : row)) }));
  }
  const setStory = (items: (prev: FormState["story"]["items"]) => FormState["story"]["items"]) =>
    patch((prev) => ({ story: { ...prev.story, items: items(prev.story.items) } }));
  const remove = <T,>(list: T[], index: number) => list.filter((_, i) => i !== index);

  async function upload(files: File[], apply: (photo: { id: string; url: string }) => void) {
    setNotice(null);
    try {
      for (const [index, file] of files.entries()) {
        setUploading(files.length > 1 ? `Mengunggah foto ${index + 1} dari ${files.length}…` : "Mengunggah foto…");
        apply(await uploadPhoto(file));
      }
    } catch (err) {
      setNotice({ ok: false, text: message(err) });
    } finally {
      setUploading(null);
    }
  }

  async function uploadMusic(file: File) {
    setNotice(null);
    setUploading("Mengunggah lagu…");
    try {
      const song = await uploadSong(file);
      patch(() => ({ music: { media_id: song.id, url: song.url, name: file.name } }));
    } catch (err) {
      setNotice({ ok: false, text: message(err) });
    } finally {
      setUploading(null);
    }
  }

  async function save(): Promise<boolean> {
    if (!formRef.current?.reportValidity()) return false;
    setBusy(true);
    setNotice(null);
    try {
      const result = toForm((await saveInvitationContent(invitation.id, form)).content);
      setForm(result);
      setSaved(JSON.stringify(result));
      if (slug !== savedSlug) {
        const updated = await updateInvitationSlug(invitation.id, slugify(slug));
        setSlug(updated.slug);
        setSavedSlug(updated.slug);
      }
      setNotice({ ok: true, text: "Perubahan tersimpan." });
      router.refresh();
      return true;
    } catch (err) {
      setNotice({ ok: false, text: message(err) });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish() {
    const publish = status !== "published";
    if (!publish && !window.confirm("Tamu tidak akan bisa membuka undangan ini. Lanjutkan?")) return;
    if (publish && dirty && !(await save())) return;
    setBusy(true);
    setNotice(null);
    try {
      setStatus((await setInvitationPublished(invitation.id, publish)).status);
      setNotice({ ok: true, text: publish ? "Undangan sudah bisa dibuka tamu." : "Undangan ditutup untuk tamu." });
      router.refresh();
    } catch (err) {
      setNotice({ ok: false, text: message(err) });
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Hapus undangan ini? Tamu tidak akan bisa membukanya lagi.")) return;
    setBusy(true);
    try {
      await deleteInvitation(invitation.id);
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setNotice({ ok: false, text: message(err) });
      setBusy(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        void save();
      }}
      className="space-y-5"
    >
      <section className={`${CARD} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-stone">Status: <strong className="text-ink">{STATUS_LABEL[status]}</strong></p>
          <div className="flex flex-wrap gap-2">
            {status === "published" ? (
              <a href={`/${savedSlug}`} target="_blank" rel="noreferrer" className={SECONDARY}>Buka undangan</a>
            ) : null}
            <Link href={`/buku-tamu?undangan=${invitation.id}`} className={SECONDARY}>Buku tamu</Link>
            <Link href={`/dashboard/undangan/${invitation.id}/rsvp`} className={SECONDARY}>RSVP</Link>
            <button type="button" onClick={togglePublish} disabled={locked} className={status === "published" ? SECONDARY : PRIMARY}>
              {status === "published" ? "Batalkan publikasi" : "Publikasikan"}
            </button>
          </div>
        </div>
        <Field label="Alamat undangan" required maxLength={100} value={slug} onChange={(value) => { setNotice(null); setSlug(value); }} />
        {status === "published" && slug !== savedSlug ? (
          <p className="text-sm text-amber-800">Link lama yang sudah dibagikan tidak akan bisa dibuka setelah alamat diganti.</p>
        ) : null}
      </section>

      <nav aria-label="Bagian undangan" className="scrollbar-none sticky top-[var(--shell-header,4rem)] z-10 -mx-4 flex gap-2 overflow-x-auto bg-canvas/90 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6">
        {SECTIONS.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="inline-flex min-h-9 shrink-0 items-center rounded-full border border-line bg-white px-3.5 text-sm font-medium text-ink-soft transition-colors hover:border-brand/40 hover:text-brand">
            {item.label}
          </a>
        ))}
      </nav>

      <Section id="mempelai" title="Mempelai">
        <div className="grid gap-6 md:grid-cols-2">
          {PEOPLE.map(({ key, label, parents }) => (
            <div key={key} role="group" aria-label={label} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">{label}</h3>
              <Field label="Nama lengkap" required value={form.couple[`${key}_name`]} onChange={(v) => setCouple({ [`${key}_name`]: v })} />
              <Field label="Nama panggilan" value={form.couple[`${key}_nickname`]} onChange={(v) => setCouple({ [`${key}_nickname`]: v })} />
              <Field label="Orang tua" placeholder={parents} value={form.couple[`${key}_parents`]} onChange={(v) => setCouple({ [`${key}_parents`]: v })} />
              <Field label="Tentang" multiline maxLength={1000} value={form.couple[`${key}_bio`]} onChange={(v) => setCouple({ [`${key}_bio`]: v })} />
              <PhotoField
                label="Foto"
                url={form.couple[`${key}_photo_url`]}
                disabled={locked}
                onPick={(file) => upload([file], (photo) => setCouple({ [`${key}_photo_media_id`]: photo.id, [`${key}_photo_url`]: photo.url }))}
                onRemove={() => setCouple({ [`${key}_photo_media_id`]: null, [`${key}_photo_url`]: null })}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section id="acara" title="Acara" hint="Isi minimal satu acara sebelum mempublikasikan undangan.">
        {form.events.map((event, i) => (
          <Item
            key={i}
            label="Acara"
            index={i}
            count={form.events.length}
            onMove={(to) => patch((prev) => ({ events: moved(prev.events, i, to) }))}
            onRemove={() => patch((prev) => ({ events: remove(prev.events, i) }))}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-ink">
                Jenis
                <select value={event.type} onChange={(e) => setRow("events", i, { type: e.target.value as EventType })} className={`${INPUT} mt-1.5`}>
                  {Object.entries(EVENT_TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <Field label="Nama acara" required value={event.title} onChange={(v) => setRow("events", i, { title: v })} />
              <Field label="Tanggal" type="date" required value={event.date} onChange={(v) => setRow("events", i, { date: v })} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Mulai" type="time" value={event.start_time} onChange={(v) => setRow("events", i, { start_time: v || null })} />
                <Field label="Selesai" type="time" value={event.end_time} onChange={(v) => setRow("events", i, { end_time: v || null })} />
              </div>
              <Field label="Nama tempat" value={event.venue_name} onChange={(v) => setRow("events", i, { venue_name: v })} />
              <Field label="Link Google Maps" type="url" placeholder="https://" maxLength={2000} value={event.maps_url} onChange={(v) => setRow("events", i, { maps_url: v || null })} />
            </div>
            <Field label="Alamat" multiline maxLength={1000} value={event.address} onChange={(v) => setRow("events", i, { address: v })} />
          </Item>
        ))}
        {form.events.length < MAX.events ? (
          <button
            type="button"
            className={SECONDARY}
            onClick={() => patch((prev) => ({
              events: [...prev.events, {
                type: prev.events.length ? "resepsi" : "akad",
                title: prev.events.length ? "Resepsi" : "Akad Nikah",
                date: prev.events.at(-1)?.date ?? "",
                start_time: null, end_time: null, venue_name: null, address: null, maps_url: null, description: null,
              }],
            }))}
          >
            + Tambah acara
          </button>
        ) : null}
      </Section>

      <Section id="cerita" title="Cerita" hint="Opsional. Tidak ditampilkan kalau kosong.">
        <Field label="Judul bagian" placeholder="Kisah Kami" value={form.story.title} onChange={(v) => patch((prev) => ({ story: { ...prev.story, title: v } }))} />
        {form.story.items.map((item, i) => {
          const set = (values: Partial<typeof item>) => setStory((items) => items.map((row, n) => (n === i ? { ...row, ...values } : row)));
          return (
            <Item key={i} label="Cerita" index={i} count={form.story.items.length} onMove={(to) => setStory((items) => moved(items, i, to))} onRemove={() => setStory((items) => remove(items, i))}>
              <div className="grid gap-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <Field label="Tahun" maxLength={20} value={item.year} onChange={(v) => set({ year: v })} />
                <Field label="Judul" required value={item.title} onChange={(v) => set({ title: v })} />
              </div>
              <Field label="Isi cerita" multiline maxLength={1000} value={item.description} onChange={(v) => set({ description: v })} />
            </Item>
          );
        })}
        {form.story.items.length < MAX.story ? (
          <button type="button" className={SECONDARY} onClick={() => setStory((items) => [...items, { year: null, title: "", description: null }])}>+ Tambah cerita</button>
        ) : null}
      </Section>

      <Section id="galeri" title="Galeri" hint={`Maksimal ${MAX.gallery} foto. Foto pertama menjadi foto sampul undangan.`}>
        {form.gallery.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {form.gallery.map((photo, i) => (
              <li key={`${photo.media_id}-${i}`} className="relative overflow-hidden rounded-2xl border border-line bg-white">
                {i === 0 ? <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-xs font-semibold text-brand shadow-sm">Sampul</span> : null}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url ?? ""} alt={`Foto ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover" />
                <div className="flex items-center justify-between">
                  <button type="button" aria-label={`Majukan foto ${i + 1}`} disabled={i === 0} onClick={() => patch((prev) => ({ gallery: moved(prev.gallery, i, i - 1) }))} className="size-11 disabled:opacity-30">←</button>
                  <button type="button" aria-label={`Hapus foto ${i + 1}`} onClick={() => patch((prev) => ({ gallery: remove(prev.gallery, i) }))} className="size-11 text-red-700">✕</button>
                  <button type="button" aria-label={`Mundurkan foto ${i + 1}`} disabled={i === form.gallery.length - 1} onClick={() => patch((prev) => ({ gallery: moved(prev.gallery, i, i + 1) }))} className="size-11 disabled:opacity-30">→</button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
        {form.gallery.length < MAX.gallery ? (
          <label className={`${SECONDARY} cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-deep ${locked ? "opacity-60" : ""}`}>
            + Tambah foto
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={locked}
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []).slice(0, MAX.gallery - form.gallery.length);
                e.target.value = "";
                void upload(files, (photo) => patch((prev) => ({ gallery: [...prev.gallery, { media_id: photo.id, url: photo.url, caption: null }] })));
              }}
            />
          </label>
        ) : null}
      </Section>

      <Section id="tanda-kasih" title="Tanda Kasih" hint="Opsional. Nomor rekening akan terlihat oleh semua orang yang membuka undangan.">
        {form.gifts.map((gift, i) => (
          <Item key={i} label="Rekening" index={i} count={form.gifts.length} onMove={(to) => patch((prev) => ({ gifts: moved(prev.gifts, i, to) }))} onRemove={() => patch((prev) => ({ gifts: remove(prev.gifts, i) }))}>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Bank / e-wallet" required value={gift.bank_name} onChange={(v) => setRow("gifts", i, { bank_name: v })} />
              <Field label="Nomor" required maxLength={50} inputMode="numeric" value={gift.account_number} onChange={(v) => setRow("gifts", i, { account_number: v })} />
              <Field label="Atas nama" required value={gift.account_holder} onChange={(v) => setRow("gifts", i, { account_holder: v })} />
            </div>
            <PhotoField
              label="QRIS"
              url={gift.qris_url}
              disabled={locked}
              onPick={(file) => upload([file], (photo) => setRow("gifts", i, { qris_media_id: photo.id, qris_url: photo.url }))}
              onRemove={() => setRow("gifts", i, { qris_media_id: null, qris_url: null })}
            />
          </Item>
        ))}
        {form.gifts.length < MAX.gifts ? (
          <button
            type="button"
            className={SECONDARY}
            onClick={() => patch((prev) => ({ gifts: [...prev.gifts, { bank_name: "", account_number: "", account_holder: "", qris_media_id: null, qris_url: null }] }))}
          >
            + Tambah rekening
          </button>
        ) : null}
      </Section>

      <Section id="musik" title="Musik Latar" hint={`Opsional. Lagu diputar setelah tamu membuka undangan. Format MP3, M4A, atau OGG, maksimal ${MAX_SONG_MB} MB.`}>
        {form.music.url ? (
          <div className="space-y-3 rounded-2xl border border-line bg-canvas/60 p-4">
            <p className="text-sm font-medium text-ink [overflow-wrap:anywhere]">{form.music.name ?? "Lagu"}</p>
            <audio controls preload="none" src={form.music.url} className="w-full" />
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <label className={`${SECONDARY} cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-deep ${locked ? "opacity-60" : ""}`}>
            {form.music.url ? "Ganti lagu" : "+ Pilih lagu"}
            <input
              type="file"
              accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,.mp3,.m4a,.aac,.ogg"
              disabled={locked}
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void uploadMusic(file);
              }}
            />
          </label>
          {form.music.url ? (
            <button type="button" onClick={() => patch(() => ({ music: NO_MUSIC }))} className={DANGER}>Hapus lagu</button>
          ) : null}
        </div>
      </Section>

      <button type="button" onClick={handleDelete} disabled={locked} className={DANGER}>Hapus undangan</button>

      <div className="pb-safe sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center gap-3 border-t border-line/80 bg-white/90 px-4 pt-3 shadow-[0_-12px_32px_-20px_rgb(29_21_48/0.25)] backdrop-blur-xl sm:-mx-6 sm:px-6">
        <button type="submit" disabled={locked || !dirty} className={PRIMARY}>{busy ? "Menyimpan…" : "Simpan"}</button>
        {dirty ? (
          <span className={`${SECONDARY} opacity-50`} aria-disabled title="Simpan dulu untuk melihat pratinjau">Pratinjau</span>
        ) : (
          <Link href={`/dashboard/undangan/${invitation.id}/preview`} className={SECONDARY}>Pratinjau</Link>
        )}
        <p role="status" className={`min-w-0 text-sm ${notice && !notice.ok ? "text-red-700" : "text-stone"}`}>
          {uploading ?? notice?.text ?? (dirty ? "Ada perubahan yang belum disimpan." : "")}
        </p>
      </div>
    </form>
  );
}
