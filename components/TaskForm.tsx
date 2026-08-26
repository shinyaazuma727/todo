"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Category, Priority } from "@/lib/types";

interface TaskFormProps {
  onAdd: (input: {
    title: string;
    priority: Priority;
    category: Category;
    dueDate: string | null;
  }) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState<Category>("work");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd({
      title: trimmed,
      priority,
      category,
      dueDate: dueDate || null,
    });
    setTitle("");
    setDueDate("");
    setPriority("medium");
  }

  const selectClass =
    "rounded-lg border border-brand-100 bg-white px-2.5 py-2 text-sm text-brand-900 shadow-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-100 bg-white/80 p-4 shadow-sm backdrop-blur"
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="flex-1 rounded-lg border border-brand-100 bg-white px-3.5 py-2.5 text-sm text-brand-900 shadow-sm outline-none transition placeholder:text-brand-900/40 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
        <button
          type="submit"
          className="flex items-center gap-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 active:scale-95"
        >
          <Plus size={18} />
          追加
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className={selectClass}
        >
          <option value="high">優先度: 高</option>
          <option value="medium">優先度: 中</option>
          <option value="low">優先度: 低</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className={selectClass}
        >
          <option value="work">仕事</option>
          <option value="private">プライベート</option>
          <option value="other">その他</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className={selectClass}
        />
      </div>
    </form>
  );
}
