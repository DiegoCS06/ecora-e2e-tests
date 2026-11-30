import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { LoginModal } from '../pages/LoginModal.js';
import { RegisterModal } from '../pages/RegisterModal.js';
import { ContactoSection } from '../pages/ContactoSection.js';
import { CatalogoSection } from '../pages/CatalogoSection.js';
import { ProductoModal } from '../pages/ProductoModal.js';
import { CarritoPanel } from '../pages/CarritoPanel.js';
import { ColeccionModal } from '../pages/ColeccionModal.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { FacturaPage } from '../pages/FacturaPage.js';
import { PedidosModal } from '../pages/PedidosModal.js';
import { AdminPanelPage } from '../pages/AdminPanelPage.js';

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
  catalogo: async ({ page }, use) => {
    await use(new CatalogoSection(page));
  },
  productoModal: async ({ page }, use) => {
    await use(new ProductoModal(page));
  },
  carrito: async ({ page }, use) => {
    await use(new CarritoPanel(page));
  },
  coleccion: async ({ page }, use) => {
    await use(new ColeccionModal(page));
  },
  checkout: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  factura: async ({ page }, use) => {
    await use(new FacturaPage(page));
  },
  pedidos: async ({ page }, use) => {
    await use(new PedidosModal(page));
  },
  adminPanel: async ({ page }, use) => {
    await use(new AdminPanelPage(page));
  },
});

export { expect };