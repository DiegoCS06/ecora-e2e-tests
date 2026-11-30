import { test, expect } from '../fixtures/index.js';
import { clienteDeEntorno } from '../utils/credenciales.js';

test.describe('Permisos visibles del cliente', () => {
    test(
        'ORD-05 el cliente ve Mis pedidos y no ve Panel administrativo',
        async ({ page, header, loginModal }) => {
            const cliente = clienteDeEntorno();

            await header.ir();
            await header.abrirLogin();
            await loginModal.iniciarSesion(
                cliente.correo,
                cliente.contrasenna
            );

            await expect(loginModal.modal).toBeHidden();
            await expect(header.botonLogout).toBeVisible();
            await expect(header.botonPedidos).toBeVisible();
            await expect(header.botonAdmin).toBeHidden();

            await page.reload();

            await expect(header.botonLogout).toBeVisible();
            await expect(header.botonPedidos).toBeVisible();
            await expect(header.botonAdmin).toBeHidden();
        }
    );
});