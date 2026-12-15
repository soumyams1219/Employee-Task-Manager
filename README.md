# Employee Task Manager

A responsive **Employee Task Manager** built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. It enables teams to add employee assignments, validate inputs, track completion status, filter tasks by state, and monitor live summary counts in a clean, modern card-based interface.

---

## Features

- **Add Tasks with Validation:** Controlled task input (`onChange`) and **Add Task** button (`onClick`) with empty/whitespace-only validation and automatic error clearing as you type.
- **Stable Unique IDs:** Generates a unique ID for each task using `crypto.randomUUID()`.
- **Completion Toggle:** Mark tasks as **Completed** or **Pending** via an accessible checkbox, updating the card styling, strikethrough text, and status badge (`Completed` / `Pending`).
- **Delete Tasks:** Remove individual tasks cleanly using immutable state updates (`filter()`).
- **Live Task Summary Counts:** Real-time **Total Tasks**, **Completed**, and **Pending** summary cards computed as derived state from the task list.
- **Filter Tabs (`All` / `Pending` / `Completed`):** Switch between task views with active tab highlighting and live count badges on each tab.
- **Conditional Empty States:** Dedicated empty-state messages when no tasks exist yet or when a selected filter has no matching tasks.
- **Modern Responsive Design:** Subtle CSS radial-gradient and dot-grid surface background, elevated cards, hover transitions, Geist typography, responsive mobile/desktop layouts, and automatic light/dark mode support.

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router + Turbopack)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + custom CSS utilities in `app/globals.css`
- **Linting:** ESLint with `eslint-config-next`
- **State Management:** Built-in React `useState` and derived state (no external state libraries or backend/database required)

---

## Project Structure

```text
employee-task-manager/
├── app/
│   ├── components/
│   │   ├── TaskItem.tsx       # Reusable task card with typed props (onToggle, onDelete)
│   │   └── TaskManager.tsx    # Client Component managing task state, validation, filters & counts
│   ├── globals.css            # Tailwind CSS v4 import, Geist font setup, and .app-surface-bg gradient
│   ├── layout.tsx             # Root layout and Geist font configuration
│   └── page.tsx               # Server Component entry page rendering <TaskManager />
├── types/
│   └── task.ts                # Task TypeScript type definition
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Architecture Highlights

- **Server & Client Component Boundary:** `app/page.tsx` remains a Next.js Server Component, while interactive state and event handlers live inside `app/components/TaskManager.tsx` using the `"use client"` directive.
- **Type Safety:** `types/task.ts` defines the `Task` type (`id`, `title`, `completed`), `TaskFilter` restricts filter tabs to `"all" | "pending" | "completed"`, and `TaskItem` enforces typed props (`TaskItemProps`).
- **Immutable Updates & Derived State:** All task additions (`[...prevTasks, newTask]`), toggles (`map()`), and deletions (`filter()`) produce new state references without mutation, while summary counts and filtered lists are derived directly during render.

---
## How useState Works

`useState` is a React Hook used to store and manage data in a component.

In this Employee Task Manager, I use `useState` to store the task list and input value.

```tsx
const [tasks, setTasks] = useState<Task[]>([]);
```

- `tasks` stores the current list of tasks.
- `setTasks` updates the task list.
- `useState<Task[]>([])` initializes the task list as an empty array.

When a user adds a task, marks it as completed, or deletes it, the state is updated using the setter function. React then re-renders the component to display the updated information without refreshing the page.

This makes the application interactive and keeps the displayed task information up to date.

## Getting Started

1. **Install dependencies** (if not already installed):

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | Runs TypeScript type checking without emitting files |



