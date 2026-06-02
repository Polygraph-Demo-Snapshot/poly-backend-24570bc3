const APP_TITLE = 'PolyShopping';

export class AppInfoRepository {
  getTitle(): string {
    return APP_TITLE;
  }
}

export const appInfoRepository = new AppInfoRepository();
