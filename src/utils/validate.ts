import { AnyZodObject, ZodError } from 'zod';
import { Request, Response, NextFunction } from 'express';

export function validateBody(schema: AnyZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (e) {
      const err = e as ZodError;
      res.status(400).json({ error: err.errors?.[0]?.message ?? 'Invalid request body.' });
    }
  };
}

export function validateParams(schema: AnyZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.params = schema.parse(req.params);
      next();
    } catch (_e) {
      res.status(400).json({ error: 'Invalid "id".' });
    }
  };
}

export function validateQuery(schema: AnyZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.query = schema.parse(req.query);
      next();
    } catch (_e) {
      res.status(400).json({ error: 'Invalid query parameters.' });
    }
  };
}
