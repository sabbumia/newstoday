"use client";

import { useState, useMemo } from "react";
import { categories, AdminCategory, categoryPerformance } from "@/lib/admin/data";

function slugify(val: string) {
  return val.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
}

function fmtNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

const ICON_OPTIONS = ["💻", "⚽", "📈", "🏥", "👗", "🍽️", "✨", "🌐", "🎵", "📸", "🎮", "✈️"];
const COLOR_OPTIONS = [
  { hex: "#6366f1", label: "Indigo" },
  { hex: "#10b981", label: "Emerald" },
  { hex: "#f59e0b", label: "Amber" },
  { hex: "#0ea5e9", label: "Sky" },
  { hex: "#ec4899", label: "Pink" },
  { hex: "#f97316", label: "Orange" },
];

function ViewBar({ views, max, color }: { views: number; max: number; color: string }) {
  const pct = max > 0 ? Math.round((views / max) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-slate-500 w-12 text-right">{fmtNum(views)}</span>
    </div>
  );
}

function TrendSparkline({ name }: { name: string }) {
  const seed = name.split("").reduce((a: number, c: string) => a + c.charCodeAt(0), 0);
  const bars = Array.from({ length: 7 }, (_: unknown, i: number) => 20 + ((seed * (i + 3) * 17) % 80));
  const max = Math.max(...bars);
  return (
    <div className="flex items-end gap-0.5 h-6">
      {bars.map((h: number, i: number) => (
        <div
          key={i}
          className="w-1.5 rounded-sm bg-indigo-400"
          style={{ height: `${Math.round((h / max) * 100)}%`, opacity: 0.4 + 0.6 * (i / 6) }}
        />
      ))}
    </div>
  );
}

interface CategoryCardProps {
  cat: AdminCategory;
  maxViews: number;
  onEdit: (c: AdminCategory) => void;
  onDeleteRequest: (id: number) => void;
}

function CategoryCard({ cat, maxViews, onEdit, onDeleteRequest }: CategoryCardProps) {
  return (
    <div
      className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col"
      style={{ borderLeft: `4px solid ${cat.color}` }}
    >
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between mb-3">
          <span className="text-3xl leading-none">{cat.icon}</span>
          {cat.trending && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 text-xs font-semibold rounded-full border border-amber-200">
              Trending
            </span>
          )}
        </div>
        <h3 className="font-bold text-slate-800 text-base mb-1">{cat.name}</h3>
        <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">{cat.description}</p>
        <div className="flex gap-4 mb-4">
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Articles</p>
            <p className="font-bold text-slate-800 text-sm">{fmtNum(cat.articles)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Views</p>
            <p className="font-bold text-slate-800 text-sm">{fmtNum(cat.views)}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1">View Share</p>
          <ViewBar views={cat.views} max={maxViews} color={cat.color} />
        </div>
      </div>
      <div className="border-t border-slate-100 px-5 py-3 flex gap-2">
        <button
          onClick={() => onEdit(cat)}
          className="flex-1 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDeleteRequest(cat.id)}
          className="flex-1 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

interface FormState {
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

const defaultForm: FormState = {
  name: "",
  slug: "",
  description: "",
  icon: "💻",
  color: "#6366f1",
};

function CategoryFormPanel({
  initial,
  onSave,
  onCancel,
}: {
  initial?: FormState;
  onSave: (f: FormState) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FormState>(initial ?? defaultForm);
  const [slugEdited, setSlugEdited] = useState(false);

  function handleName(val: string) {
    setForm((f) => ({ ...f, name: val, slug: slugEdited ? f.slug : slugify(val) }));
  }

  function handleSlug(val: string) {
    setSlugEdited(true);
    setForm((f) => ({ ...f, slug: slugify(val) }));
  }

  const selectedColor = COLOR_OPTIONS.find((c) => c.hex === form.color);

  return (
    <div className="bg-white border border-indigo-100 rounded-2xl shadow-md p-6">
      <h2 className="text-lg font-bold text-slate-800 mb-5">
        {initial ? "Edit Category" : "Add New Category"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Category Name *</label>
          <input
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="e.g. Science"
            value={form.name}
            onChange={(e) => handleName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Slug <span className="text-slate-400">(auto-generated)</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs select-none">/</span>
            <input
              className="w-full pl-5 pr-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-500 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              value={form.slug}
              onChange={(e) => handleSlug(e.target.value)}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">Description</label>
          <textarea
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-800 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
            rows={3}
            placeholder="Brief description of the category..."
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-2">Icon</label>
          <div className="flex flex-wrap gap-2">
            {ICON_OPTIONS.map((ic) => (
              <button
                key={ic}
                type="button"
                onClick={() => setForm((f) => ({ ...f, icon: ic }))}
                className={
                  "w-9 h-9 text-lg rounded-xl border-2 transition-colors " +
                  (form.icon === ic ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-slate-300")
                }
              >
                {ic}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-2">Accent Color</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => setForm((f) => ({ ...f, color: c.hex }))}
                title={c.label}
                className={
                  "w-8 h-8 rounded-full border-4 transition-transform hover:scale-110 " +
                  (form.color === c.hex ? "border-slate-400 scale-110" : "border-white shadow-sm")
                }
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-1.5">Selected: {selectedColor?.label ?? "Custom"}</p>
        </div>
      </div>

      {/* Preview */}
      <div
        className="mt-5 px-4 py-3 rounded-xl flex items-center gap-3 border-l-4"
        style={{ borderColor: form.color, backgroundColor: form.color + "18" }}
      >
        <span className="text-2xl">{form.icon || "?"}</span>
        <div>
          <p className="font-semibold text-slate-800 text-sm">{form.name || "Category Name"}</p>
          <p className="text-xs text-slate-500">{form.description || "Description preview"}</p>
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          type="button"
          onClick={() => onSave(form)}
          disabled={!form.name.trim()}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-medium rounded-xl transition-colors"
        >
          {initial ? "Save Changes" : "Create Category"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium rounded-xl transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  const [catList, setCatList] = useState<AdminCategory[]>(categories);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<AdminCategory | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const maxViews = useMemo(() => Math.max(...catList.map((c) => c.views), 1), [catList]);

  const analyticsRows = useMemo(() => {
    return catList.map((cat) => {
      const perf = categoryPerformance.find((p) => p.name === cat.name);
      const comments = perf?.comments ?? 0;
      const avgViews = cat.articles > 0 ? Math.round(cat.views / cat.articles) : 0;
      return { ...cat, comments, avgViews };
    });
  }, [catList]);

  function handleSave(form: FormState) {
    if (editTarget) {
      setCatList((prev) =>
        prev.map((c) =>
          c.id === editTarget.id
            ? { ...c, name: form.name, slug: form.slug, description: form.description, icon: form.icon, color: form.color }
            : c
        )
      );
      setEditTarget(null);
    } else {
      const newCat: AdminCategory = {
        id: Date.now(),
        name: form.name,
        slug: form.slug,
        description: form.description,
        icon: form.icon,
        color: form.color,
        articles: 0,
        views: 0,
        trending: false,
      };
      setCatList((prev) => [...prev, newCat]);
    }
    setShowForm(false);
  }

  function handleEdit(cat: AdminCategory) {
    setEditTarget(cat);
    setShowForm(true);
  }

  function handleDeleteRequest(id: number) {
    setDeleteConfirm(id);
  }

  function handleDeleteConfirm(id: number) {
    setCatList((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirm(null);
  }

  function cancelForm() {
    setShowForm(false);
    setEditTarget(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Category Management</h1>
          <p className="text-slate-500 text-sm mt-1">
            {catList.length} categories &middot; {catList.filter((c) => c.trending).length} trending
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditTarget(null);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
        >
          + Add Category
        </button>
      </div>

      {/* Slide-in Form Panel */}
      {showForm && (
        <CategoryFormPanel
          initial={
            editTarget
              ? {
                  name: editTarget.name,
                  slug: editTarget.slug,
                  description: editTarget.description,
                  icon: editTarget.icon,
                  color: editTarget.color,
                }
              : undefined
          }
          onSave={handleSave}
          onCancel={cancelForm}
        />
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {catList.map((cat) =>
          deleteConfirm === cat.id ? (
            <div
              key={cat.id}
              className="bg-white border-2 border-red-200 rounded-2xl p-5 flex flex-col gap-3 shadow-sm"
            >
              <p className="text-sm font-semibold text-red-600">Delete this category?</p>
              <p className="text-xs text-slate-500 font-medium">{cat.name}</p>
              <p className="text-xs text-slate-400">This action cannot be undone.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleDeleteConfirm(cat.id)}
                  className="flex-1 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-1.5 text-xs font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <CategoryCard
              key={cat.id}
              cat={cat}
              maxViews={maxViews}
              onEdit={handleEdit}
              onDeleteRequest={handleDeleteRequest}
            />
          )
        )}
      </div>

      {/* Analytics Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-800">Category Analytics</h2>
          <p className="text-slate-500 text-xs mt-0.5">Performance overview across all categories</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["Name", "Articles", "Views", "Comments", "Avg Views / Article", "Trend (7d)", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {analyticsRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: row.color }}
                      />
                      <span className="text-base leading-none">{row.icon}</span>
                      <span className="font-medium text-slate-800 whitespace-nowrap">{row.name}</span>
                      {row.trending && (
                        <span className="text-xs text-amber-500 font-bold">HOT</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 font-mono text-xs">{fmtNum(row.articles)}</td>
                  <td className="px-4 py-3 text-slate-700 font-mono text-xs">{fmtNum(row.views)}</td>
                  <td className="px-4 py-3 text-slate-700 font-mono text-xs">{fmtNum(row.comments)}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold">
                      {fmtNum(row.avgViews)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <TrendSparkline name={row.name} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleEdit(row)}
                        className="px-2.5 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRequest(row.id)}
                        className="px-2.5 py-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Showing {analyticsRows.length} of {analyticsRows.length} categories
          </p>
          <p className="text-xs text-slate-400">
            Total views:{" "}
            <span className="font-semibold text-slate-600">
              {fmtNum(catList.reduce((a, c) => a + c.views, 0))}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
