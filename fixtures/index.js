import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { LoginModal } from '../pages/LoginModal.js';
import { RegisterModal } from '../pages/RegisterModal.js';

export const test = base.extend({
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  loginModal: async ({ page }, use) => {
    await use(new LoginModal(page));
  },
  registerModal: async ({ page }, use) => {
    await use(new RegisterModal(page));
  },
});

export { expect };