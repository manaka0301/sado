"use client";

import { addUserEvent, updateUserEvent, getUserEvent, PREFECTURES, SCHOOLS } from "@/lib/chakai-storage";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit") ? Number(searchParams.get("edit")) : null;
  const editing = editId !== null;

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    prefecture: "",
    venue: "",
    address: "",
    google_map_url: "",
    school: "裏千家",
    price: 0,
    capacity: 0,
    organizer: "",
    contact_email: "",
    website_url: "",
    description: "",
    dress_code: "",
    belongings: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (editId !== null) {
      const existing = getUserEvent(editId);
      if (existing) {
        setForm({
          name: existing.name,
          date: existing.date,
          time: existing.time,
          prefecture: existing.prefecture,
          venue: existing.venue,
          address: existing.address,
          google_map_url: existing.google_map_url,
          school: existing.school,
          price: existing.price,
          capacity: existing.capacity,
          organizer: existing.organizer,
          contact_email: existing.contact_email,
          website_url: existing.website_url,
          description: existing.description,
          dress_code: existing.dress_code,
          belongings: existing.belongings,
        });
      }
    }
  }, [editId]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate(): Record<string, string> {
    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) newErrors.name = "お茶会名は必須です";
    if (!form.date.trim()) newErrors.date = "開催日は必須です";
    if (!form.prefecture.trim()) newErrors.prefecture = "都道府県は必須です";
    if (!form.venue.trim()) newErrors.venue = "会場名は必須です";
    if (!form.organizer.trim()) newErrors.organizer = "主催者は必須です";

    if (form.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact_email)) {
      newErrors.contact_email = "正しいメールアドレスの形式で入力してください";
    }

    if (form.google_map_url && !form.google_map_url.startsWith("http")) {
      newErrors.google_map_url = "URLは「http」から始めてください";
    }

    if (form.website_url && !form.website_url.startsWith("http")) {
      newErrors.website_url = "URLは「http」から始めてください";
    }

    return newErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorKey = Object.keys(newErrors)[0];
      const el = document.querySelector(`[name="${firstErrorKey}"]`);
      if (el) {
        (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (editing && editId !== null) {
      updateUserEvent(editId, form);
      setToast("更新しました");
    } else {
      addUserEvent(form);
      setToast("登録しました");
    }

    setTimeout(() => {
      router.push("/chakai");
    }, 2000);
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-matcha focus:outline-none";

  return (
    <div className="min-h-screen bg-cream pb-16">
      {/* Header */}
      <header className="bg-matcha text-white px-4 py-4 flex items-center gap-4">
        <Link href="/chakai" className="text-sm font-medium hover:opacity-80">
          ← 戻る
        </Link>
        <h1 className="text-lg font-bold">
          {editing ? "お茶会を編集" : "お茶会を登録"}
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* お茶会名 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">
            お茶会名<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>

        {/* 開催日 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">
            開催日<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          />
          {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
        </div>

        {/* 開催時間 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">開催時間</label>
          <input
            type="text"
            name="time"
            value={form.time}
            onChange={handleChange}
            placeholder="例：10:00〜16:00"
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* 都道府県 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">
            都道府県<span className="text-red-500 ml-0.5">*</span>
          </label>
          <select
            name="prefecture"
            value={form.prefecture}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          >
            <option value="">選択してください</option>
            {PREFECTURES.map((pref) => (
              <option key={pref} value={pref}>
                {pref}
              </option>
            ))}
          </select>
          {errors.prefecture && <p className="mt-1 text-xs text-red-500">{errors.prefecture}</p>}
        </div>

        {/* 会場名 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">
            会場名<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="venue"
            value={form.venue}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          />
          {errors.venue && <p className="mt-1 text-xs text-red-500">{errors.venue}</p>}
        </div>

        {/* 住所 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">住所</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* Google マップ URL */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">Google マップ URL</label>
          <input
            type="text"
            name="google_map_url"
            value={form.google_map_url}
            onChange={handleChange}
            placeholder="https://maps.google.com/..."
            className={`${inputClass} mt-1`}
          />
          {errors.google_map_url && (
            <p className="mt-1 text-xs text-red-500">{errors.google_map_url}</p>
          )}
        </div>

        {/* 流派 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">流派</label>
          <select
            name="school"
            value={form.school}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          >
            {SCHOOLS.map((school) => (
              <option key={school} value={school}>
                {school}
              </option>
            ))}
          </select>
        </div>

        {/* 参加費 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">参加費（円）</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            min="0"
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* 定員 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">定員（名）</label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            min="0"
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* 主催者 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">
            主催者<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="organizer"
            value={form.organizer}
            onChange={handleChange}
            className={`${inputClass} mt-1`}
          />
          {errors.organizer && <p className="mt-1 text-xs text-red-500">{errors.organizer}</p>}
        </div>

        {/* 連絡先メールアドレス */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">連絡先メールアドレス</label>
          <input
            type="text"
            name="contact_email"
            value={form.contact_email}
            onChange={handleChange}
            placeholder="example@example.com"
            className={`${inputClass} mt-1`}
          />
          {errors.contact_email && (
            <p className="mt-1 text-xs text-red-500">{errors.contact_email}</p>
          )}
        </div>

        {/* ウェブサイト URL */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">ウェブサイト URL</label>
          <input
            type="text"
            name="website_url"
            value={form.website_url}
            onChange={handleChange}
            placeholder="https://..."
            className={`${inputClass} mt-1`}
          />
          {errors.website_url && (
            <p className="mt-1 text-xs text-red-500">{errors.website_url}</p>
          )}
        </div>

        {/* 説明 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">説明</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* 服装 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">服装</label>
          <textarea
            name="dress_code"
            value={form.dress_code}
            onChange={handleChange}
            rows={3}
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* 持ち物 */}
        <div>
          <label className="text-sm font-medium text-matcha-dark">持ち物</label>
          <textarea
            name="belongings"
            value={form.belongings}
            onChange={handleChange}
            rows={3}
            className={`${inputClass} mt-1`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-matcha text-white py-3 rounded-full font-bold text-lg"
        >
          {editing ? "更新する" : "登録する"}
        </button>
      </form>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg z-50">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <RegisterForm />
    </Suspense>
  );
}
