"use client";

import { useState, type ChangeEvent } from "react";
import type { Task } from "@/types/task";
import TaskItem from "./TaskItem";

type TaskFilter = "all" | "pending" | "completed";

const FILTERS: { label: string; value: TaskFilter }[] = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Completed", value: "completed" },
];

export default function TaskManager() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [taskTitle, setTaskTitle] = useState("");
    const [error, setError] = useState("");
    const [filter, setFilter] = useState<TaskFilter>("all");

    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
        setTaskTitle(event.target.value);

        // Clear any previous validation error as soon as the user starts typing
        if (error) {
            setError("");
        }
    }

    function handleAddTask() {
        const trimmedTitle = taskTitle.trim();

        // Empty-input validation
        if (!trimmedTitle) {
            setError("Please enter a task title before adding.");
            return;
        }

        const newTask: Task = {
            id: crypto.randomUUID(),
            title: trimmedTitle,
            completed: false,
        };

        // Immutable update: create a new array instead of mutating `tasks`
        setTasks((prevTasks) => [...prevTasks, newTask]);
        setTaskTitle("");
        setError("");
    }
    function handleToggleTask(taskId: string) {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task
            )
        );
    }
    function handleDeleteTask(taskId: string) {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    }
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    const filterCounts: Record<TaskFilter, number> = {
        all: totalTasks,
        pending: pendingTasks,
        completed: completedTasks,
    };

    return (
        <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40">
            {/* Decorative top accent bar */}
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500" />

            <header className="mb-7 pt-1">

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-50">
                    Employee Task Manager
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
                    Organize daily employee assignments, monitor progress, and keep workflows on track.
                </p>
            </header>

            {/* Task Input + Add Button */}
            <div className="mb-7">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                        type="text"
                        value={taskTitle}
                        onChange={handleInputChange}
                        placeholder="e.g., Review Q4 onboarding checklist"
                        aria-label="New employee task"
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-xs transition-all placeholder:text-slate-400 hover:border-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                    />
                    <button
                        type="button"
                        onClick={handleAddTask}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all duration-150 hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-600/25 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-zinc-950"
                    >
                        <span aria-hidden="true" className="text-base leading-none">+</span>
                        Add Task
                    </button>
                </div>

                {/* Conditional rendering for validation error */}
                {error && (
                    <p
                        role="alert"
                        className="mt-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
                    >
                        {error}
                    </p>
                )}
            </div>

            {/* Task Summary Counts */}
            <div className="mb-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                            Total Tasks
                        </p>
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                    </div>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-zinc-50">
                        {totalTasks}
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 to-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-zinc-950">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
                            Completed
                        </p>
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-emerald-700 tabular-nums sm:text-3xl dark:text-emerald-400">
                        {completedTasks}
                    </p>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 to-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-amber-900/50 dark:from-amber-950/30 dark:to-zinc-950">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-300">
                            Pending
                        </p>
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    </div>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-amber-700 tabular-nums sm:text-3xl dark:text-amber-400">
                        {pendingTasks}
                    </p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div
                role="group"
                aria-label="Filter tasks"
                className="mb-5 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200/80 bg-slate-100/90 p-1.5 shadow-inner dark:border-zinc-800 dark:bg-zinc-950"
            >
                {FILTERS.map((tab) => {
                    const isActive = filter === tab.value;

                    return (
                        <button
                            key={tab.value}
                            type="button"
                            onClick={() => setFilter(tab.value)}
                            aria-pressed={isActive}
                            className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${isActive
                                ? "bg-indigo-600 text-white shadow-sm dark:bg-indigo-500"
                                : "text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
                                }`}
                        >
                            <span>{tab.label}</span>
                            <span
                                className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${isActive
                                    ? "bg-white/20 text-white"
                                    : "bg-slate-200/90 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                                    }`}
                            >
                                {filterCounts[tab.value]}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Empty-state & filtered list conditional rendering */}
            {tasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center dark:border-zinc-700 dark:bg-zinc-950/60">
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                        No tasks assigned yet.
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400">
                        Type an employee task above and click Add Task to get started.
                    </p>
                </div>
            ) : filteredTasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center dark:border-zinc-700 dark:bg-zinc-950/60">
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                        No {filter} tasks found.
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400">
                        Switch tabs above or add a new task to see items here.
                    </p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {filteredTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}