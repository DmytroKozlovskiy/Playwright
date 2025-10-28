import { test as base, expect } from '@playwright/test';
import GaragePage from '../pom/pages/GaragePage';

type Fixtures = {
  userGaragePage: GaragePage;
};

export const test = base.extend<Fixtures>({
  userGaragePage: async ({ page }, use) => {
    const garage = new GaragePage(page);
    await garage.goto();
    await use(garage);
  },
});

export { expect };
