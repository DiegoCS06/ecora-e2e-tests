import { BasePage } from './BasePage.js';

export class LoginModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('.login-modal');
    this.titulo = this.modal.getByRole('heading', { name: 'Iniciar sesión' });
    this.campoCorreo = this.modal.getByLabel('Correo electrónico');
    this.campoContrasenna = this.modal.getByLabel('Contraseña', { exact: true });
    this.botonEnviar = this.modal.getByRole('button', { name: 'Iniciar sesión' });
    this.botonCerrar = this.modal.getByRole('button', { name: 'Cerrar formulario' });
    this.errorGeneral = this.modal.getByRole('alert');
  }

  mensaje(texto) {
    return this.modal.getByText(texto, { exact: true });
  }

  async iniciarSesion(correo, contrasenna) {
    await this.campoCorreo.fill(correo);
    await this.campoContrasenna.fill(contrasenna);
    await this.botonEnviar.click();
  }

  async cerrar() {
    await this.botonCerrar.click();
  }
}