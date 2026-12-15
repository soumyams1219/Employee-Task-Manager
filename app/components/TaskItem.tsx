import type { Task } from "@/types/task";

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <li
            className={`group flex flex-col gap-3 rounded-2xl border p-4 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between ${
                task.completed
                    ? "border-slate-200/80 bg-slate-50/85 shadow-none dark:border-zinc-800/80 dark:bg-zinc-900/50"
                    : "border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/90 dark:hover:border-indigo-500/40"
            }`}
        >
            <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3.5 sm:items-center">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    aria-label={`Mark "${task.title}" as ${task.completed ? "pending" : "completed"}`}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-slate-300 accent-indigo-600 transition-transform duration-150 group-hover:scale-105 sm:mt-0 dark:border-zinc-700 dark:accent-indigo-500"
                />
                <span
                    className={`break-words text-sm font-medium leading-relaxed transition-colors sm:text-[15px] ${
                        task.completed
                            ? "text-slate-400 line-through dark:text-zinc-500"
                            : "text-slate-800 dark:text-zinc-100"
                    }`}
                >
                    {task.title}
                </span>
            </label>

            <div className="flex items-center justify-between gap-2.5 pl-8 sm:shrink-0 sm:justify-end sm:pl-0">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
                        task.completed
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-500/30"
                            : "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-950/70 dark:text-amber-300 dark:ring-amber-500/30"
                    }`}
                >
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${
                            task.completed ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                    />
                    {task.completed ? "Completed" : "Pending"}
                </span>

                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Delete "${task.title}"`}
                    className="cursor-pointer rounded-xl border border-red-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition-all duration-150 hover:border-red-300 hover:bg-red-50 hover:text-red-700 active:scale-95 dark:border-red-900/60 dark:bg-zinc-900 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/70 dark:hover:text-red-300"
                >
                    Delete
                </button>
            </div>
        </li>
    );
}