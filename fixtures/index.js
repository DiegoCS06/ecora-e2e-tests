import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { CatalogoSection } from '../pages/CatalogoSection.js';
import { ProductoModal } from '../pages/ProductoModal.js';
import { CarritoPanel } from '../pages/CarritoPanel.js';
import { ColeccionModal } from '../pages/ColeccionModal.js';

export const test = base.extend({
    header: async ({ page }, use) => {
        await use(new HeaderComponent(page));
    },
    // Persona 2: catálogo y carrito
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
});
export { expect };
