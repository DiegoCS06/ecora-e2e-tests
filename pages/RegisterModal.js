import { BasePage } from './BasePage.js';

export class RegisterModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('.register-modal');
    this.titulo = this.modal.getByRole('heading', { name: 'Crear una cuenta' });
    this.campoNombre = this.modal.getByLabel('Nombre completo');
    this.campoCorreo = this.modal.getByLabel('Correo electrónico');
    this.campoContrasenna = this.modal.getByLabel('Contraseña', { exact: true });
    this.campoConfirmar = this.modal.getByLabel('Confirmar contraseña');
    this.botonEnviar = this.modal.getByRole('button', { name: 'Crear cuenta' });
    this.botonCerrar = this.modal.getByRole('button', { name: 'Cerrar formulario' });
    this.mensajeExito = this.modal.locator('.alert-success');
  }

  mensaje(texto) {
    return this.modal.getByText(texto, { exact: true });
  }

  async registrar({ nombre, correo, contrasenna, confirmar }) {
    await this.campoNombre.fill(nombre);
    await this.campoCorreo.fill(correo);
    await this.campoContrasenna.fill(contrasenna);
    await this.campoConfirmar.fill(confirmar);
    await this.botonEnviar.click();
  }

  async cerrar() {
    await this.botonCerrar.click();
  }
}