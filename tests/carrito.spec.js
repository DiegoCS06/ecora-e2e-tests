import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { productoPorNombre } from '../utils/catalogo.js';
import { credenciales, iniciarSesionPorApi } from '../utils/sesion.js';

const { agregar, quitar, sinTalla, mensajes } = cargarJson('carrito.json');

test.describe('Carrito', () => {
  test.beforeEach(async ({ catalogo }) => {
    await catalogo.ir('/');
  });

  for (const caso of agregar) {
    test(`CAT-03 Agregar «${caso.producto}» (talla ${caso.talla}, cantidad ${caso.cantidad}) al carrito`, async ({
      catalogo,
      header,
      carrito,
    }) => {
      const producto = productoPorNombre(caso.producto);

      await catalogo.agregarAlCarrito(caso);

      await expect(header.contadorCarrito).toHaveText(String(caso.cantidad));
      await carrito.abrir();
      await expect(carrito.item(caso.producto)).toBeVisible();
      await expect(carrito.item(caso.producto)).toContainText(`Talla: ${caso.talla}`);
      await expect(carrito.item(caso.producto)).toContainText(`Cantidad: ${caso.cantidad}`);
      await expect.poll(() => carrito.totalNumerico()).toBe(producto.precioNumero * caso.cantidad);
    });
  }

  test('CAT-03 No se agrega al carrito si no se elige una talla', async ({
    catalogo,
    productoModal,
    header,
  }) => {
    test.skip(!sinTalla, 'Ningún producto tiene varias tallas (ver npm run datos:productos)');

    await catalogo.verColeccionCompleta();
    await catalogo.abrirDetalle(sinTalla.producto);
    await productoModal.botonAgregar.click();

    await expect(productoModal.mensajeError).toHaveText(mensajes.tallaRequerida);
    await expect(productoModal.modal).toBeVisible();
    await expect(header.contadorCarrito).toHaveText('0');
  });

  test('CAT-04 Quitar un producto actualiza la lista y recalcula el total', async ({ catalogo, header, carrito }) => {
    for (const linea of quitar.productos) {
      await catalogo.agregarAlCarrito(linea);
    }
    const restantes = quitar.productos.filter((linea) => linea.producto !== quitar.quitar);
    const totalEsperado = restantes.reduce(
      (suma, linea) => suma + productoPorNombre(linea.producto).precioNumero * linea.cantidad,
      0,
    );

    await carrito.abrir();
    await expect(carrito.items).toHaveCount(quitar.productos.length);
    await carrito.quitar(quitar.quitar);

    await expect(carrito.item(quitar.quitar)).toHaveCount(0);
    await expect(carrito.items).toHaveCount(restantes.length);
    await expect.poll(() => carrito.totalNumerico()).toBe(totalEsperado);
    await expect(header.contadorCarrito).toHaveText(String(restantes.reduce((s, l) => s + l.cantidad, 0)));
  });

  test('CAT-05 La sesión se conserva al recargar la página', async ({ page, header }) => {
    test.skip(!credenciales.cliente.correo, 'Faltan CLIENTE_CORREO y CLIENTE_CONTRASENNA en el .env');

    const usuario = await iniciarSesionPorApi(page, credenciales.cliente);
    await expect(header.saludo).toContainText(usuario.nombre);

    await page.reload();

    await expect(header.saludo).toContainText(usuario.nombre);
    await expect(header.botonLogout).toBeVisible();
    await expect(header.botonLogin).toBeHidden();
    const sesion = await header.leerSesion();
    expect(sesion?.correo).toBe(usuario.correo);
  });

  test('CAT-07 Un carrito sin productos muestra el mensaje de vacío', async ({ carrito, header }) => {
    await expect(header.contadorCarrito).toHaveText('0');

    await carrito.abrir();

    await expect(carrito.mensajeVacio).toHaveText(mensajes.carritoVacio);
    await expect(carrito.items).toHaveCount(0);
    await expect(carrito.botonPagar).toBeHidden();
  });

  test('CAT-08 Sin sesión el carrito pide iniciar sesión para pagar', async ({ catalogo, carrito }) => {
    test.skip(agregar.length === 0, 'Falta data/carrito.json (ver npm run datos:productos)');

    await catalogo.agregarAlCarrito(agregar[0]);
    await carrito.abrir();

    await expect(carrito.mensajeSinSesion).toHaveText(mensajes.pagoSinSesion);
    await expect(carrito.botonPagar).toBeHidden();
  });
});
