import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);

        this.modal = page.locator('.checkout-modal');
        this.titulo = this.modal.getByRole('heading', {
            name: 'Datos de pago',
            exact: true,
        });

        this.numeroTarjeta = this.modal.getByPlaceholder(
            '0000 0000 0000 0000',
            { exact: true }
        );
        this.vencimiento = this.modal.getByPlaceholder('MM/AA', {
            exact: true,
        });
        this.cvv = this.modal.locator('input[type="password"]');

        this.botonConfirmar = this.modal.getByRole('button', {
            name: /^Confirmar pago/,
        });

        this.errores = this.modal.locator('.form-error');
        this.estadoPago = this.modal.locator('.checkout-estado__texto');
    }

    async completarDatos({ numero, vencimiento, cvv }) {
        await this.numeroTarjeta.fill(numero);
        await this.vencimiento.fill(vencimiento);
        await this.cvv.fill(cvv);
    }

    async confirmarPago() {
        await this.botonConfirmar.click();
    }
}