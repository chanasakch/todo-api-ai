import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import todosRouter from './routes/todos';
import { notFound, errorHandler } from './middlewares/error';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => res.json({ ok: true, service: 'todo-api-ai' }));
app.use('/todos', todosRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
