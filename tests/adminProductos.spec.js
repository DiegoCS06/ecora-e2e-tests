import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { adminDeEntorno } from '../utils/credenciales.js';

const datos = cargarJson('adminProductos.json');

test.describe('Administración de productos', () => {
    test(
        'ORD-04 el administrador registra un producto visible en el catálogo',
        async ({
            page,
            header,
            loginModal,
            adminPanel,
            catalogo,
            productoModal,
        }) => {
            const admin = adminDeEntorno();
            const producto = {
                ...datos.producto,
                nombre: `${datos.producto.nombre}-${randomUUID()}`,
            };

            await header.ir();
            await header.abrirLogin();
            await loginModal.iniciarSesion(
                admin.correo,
                admin.contrasenna
            );

            await expect(loginModal.modal).toBeHidden();
            await expect(header.botonAdmin).toBeVisible();

            await adminPanel.abrir();
            await adminPanel.registrar(producto);

            await expect(adminPanel.mensaje).toHaveText(
                datos.mensajeRegistro
            );
            await expect(
                adminPanel.filaProducto(producto.nombre)
            ).toBeVisible();

            await adminPanel.volverALaTienda();
            await expect(adminPanel.panel).toBeHidden();

            // Recargar comprueba que el producto vuelve a cargarse
            // desde el backend, no solamente desde la memoria de Vue.
            await page.reload();

            await catalogo.verColeccionCompleta();
            await expect(
                catalogo.tarjeta(producto.nombre)
            ).toBeVisible();

            await expect(
                catalogo.precioDe(producto.nombre)
            ).toHaveText(datos.precioVisible);

            await catalogo.abrirDetalle(producto.nombre);

            await expect(productoModal.titulo).toHaveText(
                producto.nombre
            );
            await expect(productoModal.precio).toHaveText(
                datos.precioVisible
            );

            for (const talla of producto.tallas) {
                await expect(productoModal.talla(talla)).toBeVisible();
            }
        }
    );
});