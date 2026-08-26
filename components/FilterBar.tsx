"use client";

import { Category, CATEGORY_LABEL, Priority, PRIORITY_LABEL } from "@/lib/types";

interface FilterBarProps {
  categoryFilter: Category | "all";
  priorityFilter: Priority | "all";
  onCategoryChange: (value: Category | "all") => void;
  onPriorityChange: (value: Priority | "all") => void;
}

export default function FilterBar({
  categoryFilter,
  priorityFilter,
  onCategoryChange,
  onPriorityChange,
}: FilterBarProps) {
  const categories: (Category | "all")[] = ["all", "work", "private", "other"];
  const priorities: (Priority | "all")[] = ["all", "high", "medium", "low"];

  function chipClass(active: boolean) {
    return `rounded-full px-3 py-1.5 text-xs font-medium transition ${
      active
        ? "bg-brand-500 text-white shadow-sm"
        : "bg-white text-brand-900/60 border border-brand-100 hover:border-brand-300 hover:text-brand-700"
    }`;
  }

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-0.5 text-brand-900/40">カテゴリ</span>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onCategoryChange(c)}
            className={chipClass(categoryFilter === c)}
          >
            {c === "all" ? "すべて" : CATEGORY_LABEL[c]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-0.5 text-brand-900/40">優先度</span>
        {priorities.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPriorityChange(p)}
            className={chipClass(priorityFilter === p)}
          >
            {p === "all" ? "すべて" : PRIORITY_LABEL[p]}
          </button>
        ))}
      </div>
    </div>
  );
}
