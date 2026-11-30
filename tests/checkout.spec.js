import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { clienteDeEntorno } from '../utils/credenciales.js';

const datos = cargarJson('checkout.json');

test.describe('Validaciones del pago', () => {
    test.beforeEach(async ({
        header,
        loginModal,
        catalogo,
        carrito,
        checkout,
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

        await expect(
            carrito.item(datos.producto.producto)
        ).toBeVisible();

        await carrito.irAPagar();
        await expect(checkout.titulo).toBeVisible();
    });

    for (const caso of datos.invalidos) {
        test(`${caso.id} ${caso.descripcion}`, async ({ checkout }) => {
            await checkout.completarDatos(caso.datos);
            await checkout.confirmarPago();

            await expect(checkout.errores).toHaveText(caso.errores);
            await expect(checkout.titulo).toBeVisible();
            await expect(checkout.botonConfirmar).toBeVisible();
            await expect(checkout.estadoPago).toBeHidden();
        });
    }
});