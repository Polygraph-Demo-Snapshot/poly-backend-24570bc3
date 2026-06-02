import { describe, it, expect } from 'vitest';
import { AppInfoRepository, appInfoRepository } from './repository.js';

describe('AppInfoRepository', () => {
  describe('getTitle', () => {
    it('should return the app title', () => {
      expect(appInfoRepository.getTitle()).toBe('PolyShopping');
    });

    it('should return a string', () => {
      const repo = new AppInfoRepository();
      expect(typeof repo.getTitle()).toBe('string');
    });
  });
});
