import { BasePage } from './BasePage.js';
import { HeaderComponent } from './HeaderComponent.js';

export class PedidosModal extends BasePage {
    constructor(page) {
        super(page);

        this.header = new HeaderComponent(page);
        this.modal = page.locator('.orders-modal');
        this.tarjetas = this.modal.locator('.orders-card');
    }

    async abrir() {
        await this.header.botonPedidos.click();
    }

    orden(numero) {
        return this.tarjetas.filter({
            has: this.page.getByText(`ORDEN #${numero}`, {
                exact: true,
            }),
        });
    }

    estado(numero) {
        return this.orden(numero).locator('.orders-status');
    }

    async totalNumerico(numero) {
        const texto = await this.orden(numero)
            .locator('.orders-card__footer strong')
            .innerText();

        return Number(texto.replace(/\D/g, ''));
    }
}