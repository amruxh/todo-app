import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo, editTodo } from "../features/todos/todoSlice";
import { CheckCheck, Pencil, Trash2, Undo } from "lucide-react";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const [editText, setEditText] = useState(todo.title);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmedText = editText.trim();

    if (!trimmedText) {
      setError("Todo text cannot be empty.");
      return;
    }

    dispatch(editTodo({ id: todo.id, title: trimmedText }));
    setIsEditing(false);
    setError("");
  };

  const startEditing = () => {
    setEditText(todo.title);
    setError("");
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditText(todo.title);
    setError("");
    setIsEditing(false);
  };

  return (
    <div className="w-full rounded-2xl border border-white/12 bg-white/8 p-3 text-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.16)] backdrop-blur-lg">
      {isEditing ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex-1">
            <input
              value={editText}
              onChange={(e) => {
                setEditText(e.target.value);
                if (error && e.target.value.trim()) {
                  setError("");
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSave();
                }
                if (e.key === "Escape") {
                  cancelEditing();
                }
              }}
              className={`w-full rounded-xl border bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 focus:ring-cyan-100/20 sm:text-base ${
                error ? "border-rose-300/60" : "border-white/15"
              }`}
            />
            {error ? <p className="mt-2 text-sm text-rose-200">{error}</p> : null}
          </div>
          <div className="flex gap-2 self-end sm:self-auto">
            <button
              onClick={handleSave}
              className="rounded-xl bg-white/80 px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-white"
            >
              Save
            </button>
            <button
              onClick={cancelEditing}
              className="rounded-xl border border-white/15 bg-white/8 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/12"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span
            className={`min-w-0 break-words pr-2 text-sm leading-6 sm:text-base ${
              todo.completed ? "text-emerald-200 line-through" : "text-white"
            }`}
          >
            {todo.title}
          </span>

          <div className="flex flex-wrap gap-2 sm:justify-end">
            <button
              onClick={() => dispatch(toggleTodo(todo.id))}
              className="rounded-xl border border-white/15 bg-white/8 p-2.5 text-white/85 transition hover:bg-white/14"
              aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
            >
              {todo.completed ? <Undo size={20} /> : <CheckCheck size={20} />}
            </button>

            <button
              onClick={startEditing}
              className="rounded-xl border border-white/15 bg-white/8 p-2.5 text-white/85 transition hover:bg-white/14"
              aria-label="Edit todo"
            >
              <Pencil size={20} />
            </button>

            <button
              onClick={() => {
                if (window.confirm("Delete this todo?")) {
                  dispatch(deleteTodo(todo.id));
                }
              }}
              className="rounded-xl border border-rose-200/20 bg-rose-300/10 p-2.5 text-rose-100 transition hover:bg-rose-300/18"
              aria-label="Delete todo"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
