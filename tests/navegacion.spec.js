import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
for (const caso of cargarJson('navegacion.json')) {
    test(`El menú lleva a ${caso.enlace}`, async ({ page, header }) => {
        await header.ir('/');
        await header.irA(caso.enlace);
        await expect(page).toHaveURL(new RegExp(`${caso.hash}$`));
        await expect(page.locator(caso.hash)).toBeVisible();
    });
}
