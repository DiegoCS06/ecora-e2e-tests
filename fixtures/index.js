import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { LoginModal } from '../pages/LoginModal.js';
import { RegisterModal } from '../pages/RegisterModal.js';
import { ContactoSection } from '../pages/ContactoSection.js';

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
  contacto: async ({ page }, use) => {
    await use(new ContactoSection(page));
  },
});

export { expect };