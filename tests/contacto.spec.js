import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';

const datos = cargarJson('contacto.json');

test.describe('Contacto y suscripción', () => {
    test.beforeEach(async ({ header, contacto }) => {
        await header.ir();
        await header.irA('Contacto');

        await expect(contacto.correo).toBeVisible();
    });

    for (const caso of datos.invalidos) {
        test(`${caso.id} ${caso.descripcion}`, async ({ contacto }) => {
            await contacto.suscribirse(caso.correo);

            await expect(contacto.mensajeError).toBeVisible();
            await expect(contacto.mensajeError).toHaveText(caso.mensaje);
            await expect(contacto.mensajeExito).toBeHidden();
            await expect(contacto.correo).toBeVisible();
        });
    }

    test(
        `${datos.valido.id} ${datos.valido.descripcion}`,
        async ({ contacto }) => {
            const correo = process.env.CONTACTO_CORREO?.trim();

            if (!correo) {
                throw new Error(
                    'Configurá CONTACTO_CORREO en el .env con un correo tuyo de prueba.'
                );
            }

            await contacto.suscribirse(correo);

            await expect(contacto.mensajeExito).toBeVisible({
                timeout: 15000,
            });
            await expect(contacto.mensajeExito).toHaveText(
                datos.valido.mensaje
            );
            await expect(contacto.correo).toBeHidden();
            await expect(contacto.botonOtroCorreo).toBeVisible();

            await contacto.suscribirOtroCorreo();

            await expect(contacto.correo).toBeVisible();
            await expect(contacto.correo).toHaveValue('');
            await expect(contacto.mensajeExito).toBeHidden();
        }
    );
});