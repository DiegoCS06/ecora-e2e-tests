import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { clienteDeEntorno } from '../utils/credenciales.js';

const datos = cargarJson('compra.json');

test.describe('Consulta de pedidos', () => {
    test(
        'ORD-03 la compra aparece en Mis pedidos y persiste al recargar',
        async ({
            page,
            header,
            loginModal,
            catalogo,
            carrito,
            checkout,
            factura,
            pedidos,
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

            await catalogo.agregarAlCarrito(datos.producto);
            await carrito.abrir();
            await carrito.irAPagar();

            await expect(checkout.titulo).toBeVisible();
            await checkout.completarDatos(datos.pago);

            // Controla únicamente el azar del pago simulado.
            // La orden se registra mediante el backend real.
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

            const numeroOrden = await factura.obtenerNumero();

            await factura.volverALaTienda();
            await expect(factura.pantalla).toBeHidden();

            await pedidos.abrir();
            await expect(pedidos.modal).toBeVisible();
            await expect(pedidos.orden(numeroOrden)).toBeVisible();
            await expect(pedidos.orden(numeroOrden)).toContainText(
                datos.producto.producto
            );
            await expect(pedidos.estado(numeroOrden)).toHaveText(
                'Pendiente'
            );
            await expect.poll(
                () => pedidos.totalNumerico(numeroOrden)
            ).toBe(datos.totalEsperado);

            await page.reload();

            await expect(header.botonPedidos).toBeVisible();
            await pedidos.abrir();

            await expect(pedidos.orden(numeroOrden)).toBeVisible();
            await expect(pedidos.orden(numeroOrden)).toContainText(
                datos.producto.producto
            );
            await expect.poll(
                () => pedidos.totalNumerico(numeroOrden)
            ).toBe(datos.totalEsperado);
        }
    );
});