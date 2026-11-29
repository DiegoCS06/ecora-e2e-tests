import { test, expect } from '../fixtures/index.js';
import { cargarJson } from '../utils/datos.js';
import { clienteDeEntorno } from '../utils/credenciales.js';
import { correoUnico } from '../utils/generador.js';

const datos = cargarJson('usuarios.json');

test.describe('Registro', () => {
  test.beforeEach(async ({ header, registerModal }) => {
    await header.ir('/');
    await header.abrirRegistro();
    await expect(registerModal.modal).toBeVisible();
  });

  test('ACC-01 Registro exitoso y la cuenta nueva puede iniciar sesión', async ({ header, registerModal, loginModal }) => {
    const usuario = {
      nombre: datos.registroValido.nombre,
      correo: correoUnico(),
      contrasenna: datos.registroValido.contrasenna,
    };

    await registerModal.registrar({ ...usuario, confirmar: usuario.contrasenna });

    await expect(registerModal.mensajeExito).toHaveText('La cuenta fue creada correctamente.');
    await expect(registerModal.campoCorreo).toBeEmpty();

    // Persistencia de datos: la cuenta creada sirve para entrar
    await registerModal.cerrar();
    await expect(registerModal.modal).toBeHidden();
    await header.abrirLogin();
    await loginModal.iniciarSesion(usuario.correo, usuario.contrasenna);

    await expect(header.botonLogout).toBeVisible();
    await expect(header.saludo).toHaveText(`Hola, ${usuario.nombre}`);
  });

  test('ACC-02 Registro con un correo que ya existe', async ({ registerModal }) => {
    const cliente = clienteDeEntorno();
    await registerModal.registrar({
      nombre: datos.registroValido.nombre,
      correo: cliente.correo,
      contrasenna: datos.registroValido.contrasenna,
      confirmar: datos.registroValido.contrasenna,
    });

    await expect(registerModal.mensaje('Ya existe una cuenta registrada con este correo.')).toBeVisible();
    await expect(registerModal.mensajeExito).toBeHidden();
    await expect(registerModal.modal).toBeVisible();
  });

  for (const caso of datos.registroValidaciones) {
    test(`ACC-02 Validación del registro: ${caso.titulo}`, async ({ registerModal }) => {
      await registerModal.registrar(caso.datos);

      for (const texto of caso.errores) {
        await expect(registerModal.mensaje(texto)).toBeVisible();
      }
      await expect(registerModal.mensajeExito).toBeHidden();
      await expect(registerModal.modal).toBeVisible();
    });
  }
});