import { AppInfoRepository, appInfoRepository } from './repository.js';

export class AppInfoService {
  constructor(private repo: AppInfoRepository = appInfoRepository) {}

  getTitle(): string {
    return this.repo.getTitle();
  }
}

export const appInfoService = new AppInfoService();
