import { Router } from 'express';
import * as ctrl from '../controllers/todos.controller';
import { validateBody, validateQuery, validateParams } from '../utils/validate';
import { createTodoSchema, updateTodoSchema, listQuerySchema, idParamSchema } from '../schemas/todo.schema';

const router = Router();

router.post('/', validateBody(createTodoSchema), ctrl.create);
router.get('/', validateQuery(listQuerySchema), ctrl.list);
router.get('/:id', validateParams(idParamSchema), ctrl.getById);
router.patch('/:id', validateParams(idParamSchema), validateBody(updateTodoSchema), ctrl.patch);
router.delete('/:id', validateParams(idParamSchema), ctrl.remove);

export default router;
