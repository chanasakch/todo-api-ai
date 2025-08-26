import { Request, Response, NextFunction } from 'express';
import * as service from '../services/todos.service';

export function create(req: Request, res: Response, next: NextFunction) {
  try {
    const todo = service.createTodo(req.body.title);
    res.status(201).json(todo);
  } catch (e) { next(e); }
}

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { completed, q } = req.query as { completed?: string; q?: string };
    const filter: { completed?: boolean; q?: string } = {};
    if (completed === 'true') filter.completed = true;
    if (completed === 'false') filter.completed = false;
    if (typeof q === 'string' && q.trim() !== '') filter.q = q.trim();
    res.json(service.listTodos(filter));
  } catch (e) { next(e); }
}

export function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const todo = service.getTodo(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found.' });
    res.json(todo);
  } catch (e) { next(e); }
}

export function patch(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const updated = service.updateTodo(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Todo not found.' });
    res.json(updated);
  } catch (e) { next(e); }
}

export function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const ok = service.deleteTodo(id);
    if (!ok) return res.status(404).json({ error: 'Todo not found.' });
    res.status(204).send();
  } catch (e) { next(e); }
}
