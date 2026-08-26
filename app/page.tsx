import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 py-10 sm:py-16">
      <TodoApp />
    </main>
  );
}
