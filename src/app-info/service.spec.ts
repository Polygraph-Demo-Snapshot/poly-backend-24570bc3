import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AppInfoService } from './service.js';
import { AppInfoRepository } from './repository.js';

describe('AppInfoService', () => {
  let service: AppInfoService;
  let mockRepo: AppInfoRepository;

  beforeEach(() => {
    mockRepo = {
      getTitle: vi.fn().mockReturnValue('PolyShopping'),
    } as unknown as AppInfoRepository;

    service = new AppInfoService(mockRepo);
  });

  describe('getTitle', () => {
    it('should return the title from the repository', () => {
      const result = service.getTitle();
      expect(result).toBe('PolyShopping');
      expect(mockRepo.getTitle).toHaveBeenCalledOnce();
    });
  });
});
