import { Todo, TodoPatch } from '../types/todo';

const todos: Todo[] = [];
let nextId = 1;

const now = () => new Date().toISOString();

export function createTodo(title: string): Todo {
  const ts = now();
  const todo: Todo = { id: nextId++, title, completed: false, createdAt: ts, updatedAt: ts };
  todos.push(todo);
  return todo;
}

export function listTodos(filter: { completed?: boolean; q?: string } = {}): Todo[] {
  let out = [...todos];
  if (typeof filter.completed === 'boolean') out = out.filter(t => t.completed === filter.completed);
  if (filter.q) out = out.filter(t => t.title.toLowerCase().includes(filter.q!.toLowerCase()));
  return out;
}

export function getTodo(id: number): Todo | null {
  return todos.find(t => t.id === id) ?? null;
}

export function updateTodo(id: number, patch: TodoPatch): Todo | null {
  const todo = getTodo(id);
  if (!todo) return null;
  let changed = false;
  if ('title' in patch) { todo.title = patch.title!; changed = true; }
  if ('completed' in patch) { todo.completed = patch.completed!; changed = true; }
  if (changed) todo.updatedAt = now();
  return todo;
}

export function deleteTodo(id: number): boolean {
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) return false;
  todos.splice(idx, 1);
  return true;
}
