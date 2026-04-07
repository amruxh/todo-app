import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoList = () => {
  const todos = useSelector((state) => state.todos.list);

  return (
    <div className='mt-5 rounded-3xl border border-white/12 bg-slate-950/15 p-3 shadow-inner shadow-white/5 backdrop-blur-xl sm:p-4'>
      {todos.length === 0 ? (
        <div className='px-4 py-10 text-center text-sm text-slate-200/75 sm:text-base'>
          No todos yet. Add one above to get started.
        </div>
      ) : (
        <div className='flex flex-col gap-3'>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
