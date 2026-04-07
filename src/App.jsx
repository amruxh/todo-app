import React from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  return (
    <main className="w-full max-w-3xl">
      <section className="relative overflow-hidden rounded-[28px] border border-white/20 bg-white/12 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.45)] backdrop-blur-2xl sm:p-6 lg:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.24),rgba(255,255,255,0.05)_42%,rgba(148,163,184,0.12))]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-200/20 blur-3xl sm:h-60 sm:w-60" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky-950/35 blur-3xl sm:h-72 sm:w-72" />

        <div className="relative z-10">
          <h1 className="text-3xl mb-6 font-semibold tracking-tight text-white sm:text-4xl">
            Todo App
          </h1>

          <TodoInput />
          <TodoList />
        </div>
      </section>
    </main>
  );
}

export default App;
