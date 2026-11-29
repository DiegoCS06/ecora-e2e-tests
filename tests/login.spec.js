import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { clienteDeEntorno } from '../utils/credenciales.js';

const datos = cargarJson('usuarios.json');

test.describe('Login', () => {
  test.beforeEach(async ({ header, loginModal }) => {
    await header.ir('/');
    await header.abrirLogin();
    await expect(loginModal.modal).toBeVisible();
  });

  test('ACC-03 Login correcto y la sesión persiste al recargar', async ({ page, header, loginModal }) => {
    const cliente = clienteDeEntorno();
    await loginModal.iniciarSesion(cliente.correo, cliente.contrasenna);

    await expect(loginModal.modal).toBeHidden();
    await expect(header.botonLogout).toBeVisible();
    await expect(header.botonPedidos).toBeVisible();
    await expect(header.botonLogin).toBeHidden();

    const sesion = await header.leerSesion();
    expect(sesion.rol).toBe('cliente');
    await expect(header.saludo).toHaveText(`Hola, ${sesion.nombre}`);

    await page.reload();
    await expect(header.botonLogout).toBeVisible();
    await expect(header.saludo).toHaveText(`Hola, ${sesion.nombre}`);
  });

  for (const caso of datos.loginContrasennaIncorrecta) {
    test(`ACC-04 Login rechazado: ${caso.titulo}`, async ({ header, loginModal }) => {
      const cliente = clienteDeEntorno();
      await loginModal.iniciarSesion(cliente.correo, caso.contrasenna);

      await expect(loginModal.errorGeneral).toContainText(caso.mensaje);
      await expect(loginModal.modal).toBeVisible();
      await expect(header.botonLogin).toBeVisible();
      expect(await header.leerSesion()).toBeNull();
    });
  }

  test('ACC-05 Cierre de sesión', async ({ header, loginModal }) => {
    const cliente = clienteDeEntorno();
    await loginModal.iniciarSesion(cliente.correo, cliente.contrasenna);
    await expect(header.botonLogout).toBeVisible();

    await header.cerrarSesion();

    await expect(header.botonLogin).toBeVisible();
    await expect(header.botonRegistro).toBeVisible();
    await expect(header.saludo).toBeHidden();
    expect(await header.leerSesion()).toBeNull();
    expect(await header.leerToken()).toBeNull();
  });

  for (const caso of datos.loginValidaciones) {
    test(`ACC-07 Validación del formulario: ${caso.titulo}`, async ({ header, loginModal }) => {
      await loginModal.iniciarSesion(caso.correo, caso.contrasenna);

      for (const texto of caso.errores) {
        await expect(loginModal.mensaje(texto)).toBeVisible();
      }
      await expect(loginModal.modal).toBeVisible();
      expect(await header.leerSesion()).toBeNull();
    });
  }
});