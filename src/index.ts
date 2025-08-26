import { createServer } from 'http';
import app from './app';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
createServer(app).listen(PORT, () => {
  console.log(`todo-api-ai is running on http://localhost:${PORT}`);
});
