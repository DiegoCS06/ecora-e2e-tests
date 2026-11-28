import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';

const { agregar } = cargarJson('carrito.json');

// Esta prueba describe el comportamiento CORRECTO y falla porque la app tiene un defecto:
// el carrito vive solo en memoria (App.vue) y se pierde al recargar la página.
// Se ejecuta aparte con: npm run test:defectos
test.describe('Defectos conocidos', () => {
  test('CAT-05 El carrito se conserva al recargar la página @defecto', async ({ page, catalogo, header }) => {
    test.skip(agregar.length === 0, 'Falta data/carrito.json (ver npm run datos:productos)');

    await catalogo.ir('/');
    await catalogo.agregarAlCarrito(agregar[0]);
    await expect(header.contadorCarrito).toHaveText(String(agregar[0].cantidad));

    await page.reload();

    await expect(header.contadorCarrito).toHaveText(String(agregar[0].cantidad));
  });
});
