import TaskManager from "./components/TaskManager";

export default function Home() {
  return (
    <main className="app-surface-bg flex flex-1 items-start justify-center px-4 py-8 sm:px-6 sm:py-14">
      <TaskManager />
    </main>
  );
}