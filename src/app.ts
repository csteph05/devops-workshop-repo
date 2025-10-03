import express, { Express, Request, Response } from 'express';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello, world!');
});

// /name?name=ej
app.get('/name', (req: Request, res: Response) => {
  const { name } = req.query;
  return res.json({
    name: name,
  });
});

export default app;
