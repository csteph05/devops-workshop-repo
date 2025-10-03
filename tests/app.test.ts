import request from 'supertest';
import app from '../src/app';

describe('GET /', () => {
  it('should respond with a 200 status code and "Hello, world!"', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello, world!');
  });
});

describe('GET /name', () => {
  it('should respond with a 200 status code and the provided name', async () => {
    const response = await request(app).get('/name?name=ej');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ name: 'ej' });
  });

  it('should respond with a 200 status code and a null name if not provided', async () => {
    const response = await request(app).get('/name');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ name: undefined });
  });
});
