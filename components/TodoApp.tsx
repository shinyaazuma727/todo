"use client";

import { useEffect, useMemo, useState } from "react";
import { loadTasks, saveTasks } from "@/lib/storage";
import { Category, Priority, PRIORITY_ORDER, Task } from "@/lib/types";
import ProgressRing from "./ProgressRing";
import TaskForm from "./TaskForm";
import FilterBar from "./FilterBar";
import TaskList from "./TaskList";

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [mounted, setMounted] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");

  useEffect(() => {
    setTasks(loadTasks());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    saveTasks(tasks);
  }, [tasks, mounted]);

  function addTask(input: {
    title: string;
    priority: Priority;
    category: Category;
    dueDate: string | null;
  }) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      completed: false,
      priority: input.priority,
      category: input.category,
      dueDate: input.dueDate,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const completedCount = tasks.filter((t) => t.completed).length;
  const completionPercent =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const visibleTasks = useMemo(() => {
    return tasks
      .filter(
        (t) => categoryFilter === "all" || t.category === categoryFilter
      )
      .filter(
        (t) => priorityFilter === "all" || t.priority === priorityFilter
      )
      .slice()
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.dueDate && b.dueDate) {
          if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
        } else if (a.dueDate || b.dueDate) {
          return a.dueDate ? -1 : 1;
        }
        if (a.priority !== b.priority) {
          return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        }
        return b.createdAt - a.createdAt;
      });
  }, [tasks, categoryFilter, priorityFilter]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-white/80 p-5 shadow-sm backdrop-blur">
        <div>
          <h1 className="text-xl font-bold text-brand-800">ToDo管理</h1>
          <p className="mt-1 text-xs text-brand-900/50">
            {tasks.length === 0
              ? "今日のタスクを追加しましょう"
              : `全${tasks.length}件中 ${completedCount}件 完了`}
          </p>
        </div>
        <ProgressRing percent={completionPercent} />
      </header>

      <TaskForm onAdd={addTask} />

      {tasks.length > 0 && (
        <FilterBar
          categoryFilter={categoryFilter}
          priorityFilter={priorityFilter}
          onCategoryChange={setCategoryFilter}
          onPriorityChange={setPriorityFilter}
        />
      )}

      <TaskList
        tasks={visibleTasks}
        hasAnyTasks={tasks.length > 0}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}
