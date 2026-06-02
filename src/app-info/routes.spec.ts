import { describe, it, expect, vi, beforeEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import { appInfoRoutes } from './routes.js';

vi.mock('./service.js', () => ({
  appInfoService: {
    getTitle: vi.fn().mockReturnValue('PolyShopping'),
  },
}));

describe('App Info Routes', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(appInfoRoutes);
    await app.ready();
  });

  describe('GET /api/app-title', () => {
    it('should return 200 with the app title', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/app-title',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body).toEqual({ title: 'PolyShopping' });
    });
  });
});
