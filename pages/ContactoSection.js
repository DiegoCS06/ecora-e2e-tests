import { BasePage } from './BasePage.js';

export class ContactoSection extends BasePage {
    constructor(page) {
        super(page);

        this.seccion = page.locator('#contacto');
        this.correo = this.seccion.getByRole('textbox', {
            name: 'Correo electrónico',
            exact: true,
        });
        this.botonSuscribir = this.seccion.getByRole('button', {
            name: 'Suscribir →',
            exact: true,
        });
        this.mensajeError = this.seccion.locator('.contact__error');
        this.mensajeExito = this.seccion.locator(
            '.contact__subscribed-text'
        );
        this.botonOtroCorreo = this.seccion.getByRole('button', {
            name: 'Suscribir otro correo',
            exact: true,
        });
    }

    async suscribirse(correo) {
        await this.correo.fill(correo);
        await this.botonSuscribir.click();
    }

    async suscribirOtroCorreo() {
        await this.botonOtroCorreo.click();
    }
}