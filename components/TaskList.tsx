"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList } from "lucide-react";
import { Task } from "@/lib/types";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  hasAnyTasks: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({
  tasks,
  hasAnyTasks,
  onToggle,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-brand-200 bg-white/50 py-14 text-center"
      >
        <ClipboardList size={28} className="text-brand-300" />
        <p className="text-sm text-brand-900/50">
          {hasAnyTasks
            ? "条件に一致するタスクがありません"
            : "タスクがありません。追加してみましょう！"}
        </p>
      </motion.div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
