import { FastifyInstance, RouteShorthandOptions } from 'fastify';
import { appInfoService } from './service.js';

export async function appInfoRoutes(fastify: FastifyInstance) {
  const getAppTitleOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'object',
          required: ['title'],
          properties: {
            title: { type: 'string' },
          },
        },
      },
    },
  };

  fastify.get('/api/app-title', getAppTitleOpts, async () => {
    return { title: appInfoService.getTitle() };
  });
}
