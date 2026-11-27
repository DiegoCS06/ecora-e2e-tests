import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent.js';
export const test = base.extend({
    header: async ({ page }, use) => {
        await use(new HeaderComponent(page));
    },
});
export { expect };
