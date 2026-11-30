import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';

const { catalogo: productos, busqueda } = cargarJson('productos.json');

test.describe('Catálogo', () => {
  test.beforeEach(async ({ catalogo }) => {
    await catalogo.ir('/');
  });

  test('CAT-01 El catálogo muestra los productos con nombre y precio', async ({ catalogo }) => {
    expect(productos, 'Falta data/productos.json: ejecutar npm run datos:productos').not.toHaveLength(0);
    await catalogo.verColeccionCompleta();

    for (const producto of productos) {
      await expect(catalogo.tarjeta(producto.nombre)).toBeVisible();
      await expect(catalogo.precioDe(producto.nombre)).toHaveText(producto.precio);
    }
  });

  for (const producto of productos.slice(0, 2)) {
    test(`CAT-02 Abrir el detalle de «${producto.nombre}»`, async ({ catalogo, productoModal }) => {
      await catalogo.verColeccionCompleta();
      await catalogo.abrirDetalle(producto.nombre);

      await expect(productoModal.modal).toBeVisible();
      await expect(productoModal.titulo).toHaveText(producto.nombre);
      await expect(productoModal.precio).toHaveText(producto.precio);
      for (const talla of producto.tallas) {
        await expect(productoModal.talla(talla)).toBeVisible();
      }
      await expect(productoModal.botonAgregar).toBeVisible();

      await productoModal.cerrar();
      await expect(productoModal.modal).toBeHidden();
    });
  }
});

test.describe('Colección completa (desde el Hero)', () => {
  test.beforeEach(async ({ coleccion }) => {
    await coleccion.ir('/');
    await coleccion.abrirDesdeHero();
    await expect(coleccion.modal).toBeVisible();
  });

  for (const producto of productos.slice(0, 2)) {
    test(`CAT-06 Buscar «${producto.nombre}» en la colección completa`, async ({ coleccion }) => {
      await expect(coleccion.tarjeta(producto.nombre)).toBeVisible();

      await coleccion.buscar(producto.nombre);

      await expect(coleccion.tarjeta(producto.nombre)).toBeVisible();
    });
  }

  test('CAT-06 Una búsqueda sin coincidencias muestra el mensaje de vacío', async ({ coleccion }) => {
    await coleccion.buscar(busqueda.textoSinResultados);

    await expect(coleccion.tarjetas).toHaveCount(0);
    await expect(coleccion.mensajeSinResultados).toHaveText(busqueda.mensajeSinResultados);
  });
});
