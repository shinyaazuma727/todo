"use client";

import { motion } from "framer-motion";
import { Check, Trash2 } from "lucide-react";
import { CATEGORY_LABEL, PRIORITY_LABEL, Task } from "@/lib/types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_DOT: Record<Task["priority"], string> = {
  high: "bg-rose-500",
  medium: "bg-amber-500",
  low: "bg-sky-500",
};

const CATEGORY_STYLE: Record<Task["category"], string> = {
  work: "bg-brand-50 text-brand-700",
  private: "bg-violet-50 text-violet-700",
  other: "bg-slate-100 text-slate-600",
};

function formatDueDate(dueDate: string): string {
  const [y, m, d] = dueDate.split("-");
  return `${m}/${d}`;
}

function isOverdue(dueDate: string, completed: boolean): boolean {
  if (completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dueDate) < today;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const overdue = task.dueDate ? isOverdue(task.dueDate, task.completed) : false;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white/90 px-3.5 py-3 shadow-sm"
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "未完了に戻す" : "完了にする"}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
          task.completed
            ? "border-brand-500 bg-brand-500"
            : "border-brand-200 bg-white hover:border-brand-400"
        }`}
      >
        <motion.span
          initial={false}
          animate={{ scale: task.completed ? 1 : 0, opacity: task.completed ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
        >
          <Check size={14} strokeWidth={3} className="text-white" />
        </motion.span>
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-medium transition-colors ${
            task.completed ? "text-brand-900/35 line-through" : "text-brand-900"
          }`}
        >
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 text-[11px] text-brand-900/50">
            <span className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOT[task.priority]}`} />
            {PRIORITY_LABEL[task.priority]}
          </span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] font-medium ${CATEGORY_STYLE[task.category]}`}
          >
            {CATEGORY_LABEL[task.category]}
          </span>
          {task.dueDate && (
            <span
              className={`text-[11px] ${
                overdue ? "font-semibold text-rose-500" : "text-brand-900/45"
              }`}
            >
              期限 {formatDueDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label="削除"
        className="shrink-0 rounded-lg p-1.5 text-brand-900/30 transition hover:bg-rose-50 hover:text-rose-500"
      >
        <Trash2 size={16} />
      </button>
    </motion.li>
  );
}
