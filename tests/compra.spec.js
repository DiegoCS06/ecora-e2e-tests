import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { clienteDeEntorno } from '../utils/credenciales.js';

const datos = cargarJson('compra.json');

test.describe('Compra y factura', () => {
    test(
        'ORD-01 completa una compra y muestra la factura correcta',
        async ({
            page,
            header,
            loginModal,
            catalogo,
            carrito,
            checkout,
            factura,
        }) => {
            const cliente = clienteDeEntorno();

            await header.ir();
            await header.abrirLogin();
            await loginModal.iniciarSesion(
                cliente.correo,
                cliente.contrasenna
            );

            await expect(loginModal.modal).toBeHidden();
            await expect(header.botonPedidos).toBeVisible();

            const sesion = await header.leerSesion();
            expect(sesion?.nombre).toEqual(expect.any(String));

            await catalogo.agregarAlCarrito(datos.producto);
            await carrito.abrir();

            await expect.poll(
                () => carrito.totalNumerico()
            ).toBe(datos.totalEsperado);

            await carrito.irAPagar();
            await expect(checkout.titulo).toBeVisible();
            await checkout.completarDatos(datos.pago);

            // Controla el azar del pago simulado en este navegador.
            // No intercepta ni reemplaza la respuesta del backend.
            await page.evaluate(() => {
                window.__ecoraRandomOriginal = Math.random;
                Math.random = () => 0.5;
            });

            try {
                await checkout.confirmarPago();

                await expect(factura.pantalla).toBeVisible({
                    timeout: 15000,
                });
            } finally {
                await page.evaluate(() => {
                    Math.random = window.__ecoraRandomOriginal;
                    delete window.__ecoraRandomOriginal;
                });
            }

            await expect(factura.numero).toHaveText(
                /^FACTURA N.º \d+$/
            );
            await expect(factura.cliente).toHaveText(sesion.nombre);

            await expect(factura.filas).toHaveCount(1);
            await expect(factura.filas.first()).toContainText(
                datos.producto.producto
            );
            await expect(factura.filas.first()).toContainText(
                datos.producto.talla
            );

            await expect.poll(
                () => factura.totalNumerico()
            ).toBe(datos.totalEsperado);

            await factura.volverALaTienda();
            await expect(factura.pantalla).toBeHidden();
            await expect(header.contadorCarrito).toHaveText('0');
        }
    );
});