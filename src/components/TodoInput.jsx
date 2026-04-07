import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todos/todoSlice';

const TodoInput = () => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      setError('Please enter a todo before adding it.');
      return;
    }

    dispatch(addTodo(trimmedText));
    setText('');
    setError('');
  };

  return (
    <div className='mb-4'>
      <div className='flex flex-col gap-3 sm:flex-row'>
        <div className='flex-1'>
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error && e.target.value.trim()) {
                setError('');
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleAdd();
              }
            }}
            placeholder='Enter todo'
            className={`w-full rounded-2xl border bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-200/45 outline-none transition focus:border-cyan-200/50 focus:bg-white/14 focus:ring-2 focus:ring-cyan-100/20 sm:text-base ${
              error ? 'border-rose-300/60' : 'border-white/15'
            }`}
          />
        </div>
        <button
          onClick={handleAdd}
          className='rounded-2xl border border-white/20 bg-white/80 px-5 py-3 font-medium text-slate-900 transition hover:bg-white sm:min-w-28'
        >
          Add Task
        </button>
      </div>
      {error ? <p className='mt-2 text-sm text-rose-200'>{error}</p> : null}
    </div>
  );
};

export default TodoInput;
